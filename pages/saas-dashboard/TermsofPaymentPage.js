const { expect } = require("@playwright/test");

class TermsofPaymentPage{

constructor(page){
    this.page = page;
    this.env = process.env.ENV;
    this.top_page_title = '[data-testid="store-term-of-payment__text-title"]';
    this.top_img_no_data = 'img[alt="no term of payment image"]';
    this.top_filter_all = '[data-testid="store-term-of-payment__filter-all"]';
    this.top_filter_unpaid = '[data-testid="store-term-of-payment__filter-unpaid"]';
    this.top_table = '//span[@data-testid="store-term-of-payment__transaction-date"]/ancestor::tbody';
    this.top_list_transaction_date = '[data-testid="store-term-of-payment__transaction-date"]';
    this.top_list_name = '[data-testid="store-term-of-payment__name"]';
    this.top_list_email = '[data-testid="store-term-of-payment__email"]';
    this.top_list_phone = '[data-testid="store-term-of-payment__phone"]';
    this.top_list_order_number = '[data-testid="store-term-of-payment__order-no"]';
    this.top_list_total_bill = '[data-testid="store-term-of-payment__total-bill"]';
    this.top_list_paid_label = '[data-testid="store-term-of-payment__label__paid"]';
    this.top_list_confirm_payment_button = '[data-testid="store-term-of-payment__button__confirm-payment"]';
    this.top_no_data = '[data-testid="store-term-of-payment__no-data"]';
    this.top_last_page = '[data-testid="store-term-of-payment__index"] span';
    this.next_btn = '[data-testid="store-term-of-payment__arrow__next"]'
    // popup confimation mark as paid
    this.popup_confirm_title = '[data-testid="store-term-of-payment__confirm-payment__title"]';
    this.popup_confirm_buyer_name_label = '[data-testid="store-term-of-payment__confirm-payment__buyer-name__label"]';
    this.popup_confirm_buyer_name_value = '[data-testid="store-term-of-payment__confirm-payment__buyer-name__value"]';
    this.popup_confirm_order_number_label = '[data-testid="store-term-of-payment__confirm-payment__order-no__label"]';
    this.popup_confirm_order_number_value = '[data-testid="store-term-of-payment__confirm-payment__order-no__value"]';
    this.popup_confirm_total_bill_label = '[data-testid="store-term-of-payment__confirm-payment__total-bill__label"]';
    this.popup_confirm_total_bill_value = '[data-testid="store-term-of-payment__confirm-payment__total-bill__value"]';
    this.popup_confirm_button_confirm = '[data-testid="store-term-of-payment__confirm-payment__button__primary"]';
    this.popup_confirm_button_cancel = '[data-testid="store-term-of-payment__confirm-payment__button__secondary"]';
}

async validateTermsOfPaymentPageTitle(){
    await this.page.waitForSelector(this.top_page_title);
    await expect(this.page.locator(this.top_page_title)).toHaveText('Piutang');
    await expect(this.page.locator(this.top_filter_all)).toBeVisible();
    await expect(this.page.locator(this.top_filter_unpaid)).toBeVisible();
}

async validateListSettlementTermsOfPayment(){
    await this.validateTermsOfPaymentPageTitle();
    await expect(this.page.locator(this.top_table)).toBeVisible();
    let x = 0;
    let y = 0;
    const rows = await this.page.locator(this.top_list_name).count();

    if (rows === 0){
        console.error(`failed to validate table row`)
    } else {
        for (let i = 0; i < rows; i++){
            await expect(this.page.locator(this.top_list_transaction_date).nth(i)).toBeVisible();
            await expect(this.page.locator(this.top_list_name).nth(i)).toBeVisible();
            await expect(this.page.locator(this.top_list_email).nth(i)).toBeVisible();
            await expect(this.page.locator(this.top_list_phone).nth(i)).toBeVisible();
            await expect(this.page.locator(this.top_list_order_number).nth(i)).toBeVisible();
            await expect(this.page.locator(this.top_list_total_bill).nth(i)).toBeVisible();
            try {
                await expect(this.page.locator(this.top_list_confirm_payment_button).nth(x)).toBeVisible();
                x++;
            } catch (error) {
                await expect(this.page.locator(this.top_list_paid_label).nth(y)).toBeVisible();
                y++;
            }
            console.log(`${i+1} : ${await this.page.locator(this.top_list_name).nth(i).textContent()}`);
        }
    }
}

async validateTermsOfPaymentEmptyPage(){
    await this.page.waitForSelector(this.top_page_title);
    await expect(this.page.locator(this.top_page_title)).toHaveText('Piutang');
    await expect(this.page.locator(this.top_filter_all)).not.toBeVisible();
    await expect(this.page.locator(this.top_filter_unpaid)).not.toBeVisible();
    await expect(this.page.locator(this.top_table)).not.toBeVisible();
    await expect(this.page.locator(this.top_img_no_data)).toBeVisible();
    await expect(this.page.locator(this.top_no_data)).toHaveText('Belum Ada Data Catatan Piutang');
}

async filterByUnpaid(){
    await this.page.waitForSelector(this.top_filter_unpaid);
    await this.page.locator(this.top_filter_unpaid).click();
    await this.page.waitForTimeout(1000);
}

async filterByAll(){
    await this.page.waitForTimeout(2000)
    await this.page.waitForSelector(this.top_filter_all);
    await this.page.locator(this.top_filter_all).click();
    await this.page.waitForTimeout(1000);
}

async validateFilterByUnpaid(){
    await this.filterByUnpaid();
    // validate list is unpaid
}

async filterByAllAndReload(){
    await this.filterByAll();
    await this.page.reload();
    await this.page.waitForTimeout(5000);
}

async clickOrderNumberOnListOfSettlement(){
    await this.page.locator(this.top_list_order_number).nth(0).click();
}

async clickPhoneNumberOnListOfSettlement(){
    await this.page.locator(this.top_list_phone).nth(0).click();
}

async clickPaidSettlement(order_number) {
    console.log('Order Number :',order_number)
    let index = await this.findOrderNumber(order_number);
    await this.page.locator(this.top_list_confirm_payment_button).nth(index).click();
}

async confirmToPaidSettlement(settlement){
    await this.page.waitForSelector(this.popup_confirm_title);
    let total = await this.page.locator(this.popup_confirm_total_bill_value).textContent();
    await expect(this.page.locator(this.popup_confirm_title)).toHaveText('Tandai Lunas?');
    await expect(this.page.locator(this.popup_confirm_buyer_name_label)).toHaveText('Nama Pembeli');
    await expect(this.page.locator(this.popup_confirm_buyer_name_value)).toHaveText(settlement.buyer_name);
    await expect(this.page.locator(this.popup_confirm_order_number_label)).toHaveText('No. Order');
    await expect(this.page.locator(this.popup_confirm_order_number_value)).toHaveText(settlement.order_number);
    await expect(this.page.locator(this.popup_confirm_total_bill_label)).toHaveText('Total Tagihan');
    await expect(total.replace(/\D/g, "")).toBe(settlement.total_bill.replace(/\D/g, ""));
    await this.page.locator(this.popup_confirm_button_confirm).click();
}

async cancelToPaidSettlement(settlement) {
    await this.page.waitForSelector(this.popup_confirm_title);
    await expect(this.page.locator(this.popup_confirm_title)).toHaveText('Tandai Lunas?');
    await expect(this.page.locator(this.popup_confirm_buyer_name_label)).toHaveText('Nama Pembeli');
    await expect(this.page.locator(this.popup_confirm_buyer_name_value)).toHaveText(settlement.buyer_name);
    await expect(this.page.locator(this.popup_confirm_order_number_label)).toHaveText('No. Order');
    await expect(this.page.locator(this.popup_confirm_order_number_value )).toHaveText(settlement.order_number);
    await expect(this.page.locator(this.popup_confirm_total_bill_label)).toHaveText('Total Tagihan');
    await expect(this.page.locator(this.popup_confirm_total_bill_value)).toHaveText(settlement.total_bill);
    await this.page.locator(this.popup_confirm_button_cancel).click();
}

async validateSettlementIsPaid(order_number){
    await this.findOrderNumberInAllPages(order_number);
    let xpath = `//a[contains(text(),"${order_number}")]/ancestor::tr//span[@data-testid="store-term-of-payment__label__paid"]`;
    expect(await this.page.locator(xpath).isVisible()).toBe(true);

}

async validateSettlementIsUnpaid(order_number) {
    await this.findOrderNumber(order_number);
    let xpath = `//a[contains(text(),"${order_number}")]/ancestor::tr//button[@data-testid="store-term-of-payment__button__confirm-payment"]`;
    expect(await this.page.locator(xpath).isVisible()).toBe(true);
}

async goToLastPage(){
    const last_page = await this.page.locator(this.top_last_page).count() - 1
    console.log(`page = ${await this.page.locator(this.top_last_page).nth(last_page).textContent()}`)
    await this.page.locator(this.top_last_page).nth(last_page).click();
    await this.page.waitForTimeout(2000);
}

async findOrderNumber(order_number){
    await this.page.locator(this.top_list_order_number).first().waitFor();
    const rows = await this.page.locator(this.top_list_order_number).count() - 1;
    console.log('rowss',rows)
    let index = - 1;
    for (let i = rows; i >= 0 ;i--){
        let order_number_in_row = await this.page.locator(this.top_list_order_number).nth(i).textContent();
        if (order_number_in_row === order_number){
            index = i;
            console.log(`index found on ${index}`);
            break;
        } else {
            console.log(`index not found`);
        }
    }
    return index
}

async findOrderNumberInAllPages(order_number){
    await this.page.locator(this.top_list_order_number).first().waitFor();
    const last_page_index = await this.page.locator(this.top_last_page).count() - 1
    const last_page = await this.page.locator(this.top_last_page).nth(last_page_index).textContent();
    let i = 1;
    let index = -1;
    while (index === -1){
        index = await this.findOrderNumber(order_number);
        if (index != -1 || i === last_page){
            console.log(`page = ${i}`)
            break;
        } else{
            console.log(`page = ${i}`)
            await this.page.locator(this.next_btn).click();
            await this.page.waitForTimeout(3000);
        }
        i++;
    }
    return index;
}

}

module.exports = {TermsofPaymentPage};
