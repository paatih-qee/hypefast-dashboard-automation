const { expect } = require("@playwright/test");

class MelakaCatalogBuyerOrderTrackingPage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    // Locators
    this.catalog_buyer_order_tracking_header = '[data-testid="catalog-buyer-order-tracking__header__text"]';
    // status headers
    this.catalog_buyer_order_tracking_order_status = '[data-testid="__status__text"]';
    this.catalog_buyer_order_tracking_order_status_description = '[data-testid="__status-description__text"]';
    // -- order ID
    this.catalog_buyer_order_tracking_order_id_title = '[data-testid="catalog-buyer-order-tracking__order-id__title__text"]';
    this.catalog_buyer_order_tracking_order_id_value = '[data-testid="catalog-buyer-order-tracking__order-id__value__text"]';
    this.catalog_buyer_order_tracking_order_id_copy_button = '[data-testid="catalog-buyer-order-tracking__order-id__copy__button"]';
    // -- Total Payment
    this.catalog_buyer_order_tracking_total_payment_title = '[data-testid="catalog-buyer-order-tracking__total-payment__title__text"]';
    this.catalog_buyer_order_tracking_total_payment_value = '[data-testid="catalog-buyer-order-tracking__total-payment__value__text"]';
    // -- Payment Status
    this.catalog_buyer_order_tracking_payment_status_title = '[data-testid="catalog-buyer-order-tracking__payment-status__title__text"]';
    this.catalog_buyer_order_tracking_payment_status_label = '[data-testid="catalog-buyer-order-tracking__payment-status__label"]';
    this.catalog_buyer_order_tracking_pay_button = '[data-testid="catalog-buyer-order-tracking__pay-now__button"]';
    // -- Sent to whatsapp
    this.catalog_buyer_order_tracking_sent_to_whatsapp_button = '[data-testid="catalog-buyer-order-tracking__sent-to-whatsapp__button"]';
    // -- Order tracking steps
    this.catalog_buyer_order_tracking_waiting_for_payment_steps = '[data-testid="catalog-buyer-order-tracking__waiting-for-payment__steps"]';
    this.catalog_buyer_order_tracking_waiting_for_shipment_steps = '[data-testid="catalog-buyer-order-tracking__waiting-for-shipment__steps"]';
    this.catalog_buyer_order_tracking_shipped_steps = '[data-testid="catalog-buyer-order-tracking__shipped__steps"]';
    this.catalog_buyer_order_tracking_delivered_steps = '[data-testid="catalog-buyer-order-tracking__delivered__steps"]';
    this.catalog_buyer_order_tracking_completed_steps = '[data-testid="catalog-buyer-order-tracking__completed__steps"]';
    this.catalog_buyer_order_tracking_waiting_for_payment_text = '[data-testid="catalog-buyer-order-tracking__waiting-for-payment__text"]';
    this.catalog_buyer_order_tracking_waiting_for_shipment_text = '[data-testid="catalog-buyer-order-tracking__waiting-for-shipment__text"]';
    this.catalog_buyer_order_tracking_shipped_text = '[data-testid="catalog-buyer-order-tracking__shipped__text"]';
    this.catalog_buyer_order_tracking_delivered_text = '[data-testid="catalog-buyer-order-tracking__delivered__text"]';
    this.catalog_buyer_order_tracking_completed_text = '[data-testid="catalog-buyer-order-tracking__completed__text"]';
    // button
    this.catalog_buyer_order_tracking_see_shipping_details_button = '[data-testid="catalog-buyer-order-tracking__shiping-details__button"]';
    this.catalog_buyer_order_tracking_see_accept_payment_button = '[data-testid="catalog-buyer-order-tracking__accept-payment__button"]';
    // product details
    this.catalog_buyer_order_tracking_order_details_section_title = '[data-testid="catalog-buyer-order-tracking__order-details__title"]';
    this.catalog_buyer_order_tracking_order_list_product_name_text = '[data-testid="catalog-buyer-order-tracking__products-name__text"]';
    this.catalog_buyer_order_tracking_order_list_product_price_text = '[data-testid="catalog-buyer-order-tracking__products-price__text"]';
    this.catalog_buyer_order_tracking_order_list_product_qty_text = '[data-testid="catalog-buyer-order-tracking__products-qty__text"]';
    this.catalog_buyer_order_tracking_order_total_product_text = '[data-testid="catalog-buyer-order-tracking__total-product__text"]';
    // chat CS or seller
    this.catalog_buyer_order_tracking_contact_seller_text = '[data-testid="catalog-buyer-order-tracking__contact-seller__text"]';
    this.catalog_buyer_order_tracking_contact_seller_link = '[data-testid="catalog-buyer-order-tracking__contact-seller__link"]';
    this.catalog_buyer_order_tracking_contact_cs_text = '[data-testid="catalog-buyer-order-tracking__contact-cs__text"]';
    this.catalog_buyer_order_tracking_contact_cs_link = '[data-testid="catalog-buyer-order-tracking__contact-cs__link"]';
    // cancel order button
    this.catalog_buyer_order_tracking_cancel_order_button = '[data-testid="catalog-buyer-order-tracking__cancel-order__button"]';
    // cancel order popup
    this.catalog_buyer_cancel_order_popup_title = '[data-testid="catalog-buyer-cancel-order-popup__title"]';
    this.catalog_buyer_cancel_order_popup_order_id_info = '[data-testid="catalog-buyer-cancel-order-popup__order-id-info__text"]';
    this.catalog_buyer_cancel_order_popup_cancel_description = '[data-testid="catalog-buyer-cancel-order-popup__cancel-description__text"]';
    this.catalog_buyer_cancel_order_popup_transfer_fee_info = '[data-testid="catalog-buyer-cancel-order-popup__transfer-fee__text"]';
    // -- cancel reasons sections
    this.catalog_buyer_cancel_order_popup_cancel_reason_title = '[data-testid="catalog-buyer-cancel-order-popup__cancel-reason__title"]';
    this.catalog_buyer_cancel_order_popup_cancel_reason_field = '[data-testid="catalog-buyer-cancel-order-popup__cancel-reason__field"]';
    // -- refund account sections
    this.catalog_buyer_cancel_order_popup_refund_account_title = '[data-testid="catalog-buyer-cancel-order-popup__refund-account__title"]';
    this.catalog_buyer_cancel_order_popup_refund_account_bank_dropdown = '[data-testid="catalog-buyer-cancel-order-popup__refund-account___bank__dropdown"]';
    this.catalog_buyer_cancel_order_popup_refund_account_bank_number_field = '[data-testid="catalog-buyer-cancel-order-popup__refund-account___bank-number__field"]';
    this.catalog_buyer_cancel_order_popup_refund_account_bank_name_field = '[data-testid="catalog-buyer-cancel-order-popup__refund-account___bank-name__field"]';
    // -- product details
    this.catalog_buyer_cancel_order_popup_list_product_section_title = '[data-testid="catalog-buyer-cancel-order-popup__order-details__title"]';
    this.catalog_buyer_cancel_order_popup_list_product_name_text = '[data-testid="catalog-buyer-cancel-order-popup__products-name__text"]';
    this.catalog_buyer_cancel_order_popup_list_product_varian_text = '[data-testid="catalog-buyer-cancel-order-popup__products-varian__text"]';
    this.catalog_buyer_cancel_order_popup_list_product_qty_text = '[data-testid="catalog-buyer-cancel-order-popup__products-qty__text"]';
    this.catalog_buyer_cancel_order_popup_list_product_subtotal_text = '[data-testid="catalog-buyer-cancel-order-popup__products-subtotal__text"]';
    this.catalog_buyer_cancel_order_popup_subtotal_title = '[data-testid="catalog-buyer-cancel-order-popup__subtotal__title"]';
    this.catalog_buyer_cancel_order_popup_subtotal_value = '[data-testid="catalog-buyer-cancel-order-popup__subtotal__value"]';
    this.catalog_buyer_cancel_order_popup_discount_title = '[data-testid="catalog-buyer-cancel-order-popup__discount__title"]';
    this.catalog_buyer_cancel_order_popup_discount_value = '[data-testid="catalog-buyer-cancel-order-popup__discount__value"]';
    this.catalog_buyer_cancel_order_popup_shipping_fee_title = '[data-testid="catalog-buyer-cancel-order-popup__shipping-fee__title"]';
    this.catalog_buyer_cancel_order_popup_shipping_fee_value = '[data-testid="catalog-buyer-cancel-order-popup__shipping-fee__value"]';
    this.catalog_buyer_cancel_order_popup_service_fee_title = '[data-testid="catalog-buyer-cancel-order-popup__service-fee__title"]';
    this.catalog_buyer_cancel_order_popup_service_fee_value = '[data-testid="catalog-buyer-cancel-order-popup__service-fee__value"]';
    this.catalog_buyer_cancel_order_popup_transfer_fee_title = '[data-testid="catalog-buyer-cancel-order-popup__transfer-fee__title"]';
    this.catalog_buyer_cancel_order_popup_transfer_fee_value = '[data-testid="catalog-buyer-cancel-order-popup__transfer-fee__value"]';
    this.catalog_buyer_cancel_order_popup_total_refund_title = '[data-testid="catalog-buyer-cancel-order-popup__total__title"]';
    this.catalog_buyer_cancel_order_popup_total_refund_value = '[data-testid="catalog-buyer-cancel-order-popup__total__value"]';
    // Total refund info
    this.catalog_buyer_cancel_order_popup_total_refund_label_text = '[data-testid="catalog-buyer-cancel-order-popup__total-refund__text"]';
    this.catalog_buyer_cancel_order_popup_total_refund_label_value = '[data-testid="catalog-buyer-cancel-order-popup__total-refund__value"]';
    // Footer text
    this.catalog_buyer_cancel_order_popup_footer_info_text = '[data-testid="catalog-buyer-cancel-order-popup__footer-info__text"]';
    // Buttons
    this.catalog_buyer_cancel_order_popup_back_button = '[data-testid="catalog-buyer-cancel-order-popup__back__button"]';
    this.catalog_buyer_cancel_order_popup_cancel_and_contact_seller_button = '[data-testid="catalog-buyer-cancel-order-popup__cancel-and-contact-seller__button"]';
    // popup accept order
    this.catalog_buyer_accept_order_popup_title = '[data-testid="catalog-buyer-accept-order-popup__title"]';
    this.catalog_buyer_accept_order_popup_description = '[data-testid="catalog-buyer-accept-order-popup__order-id-info__text"]';
    this.catalog_buyer_accept_order_popup_back_button = '[data-testid="catalog-buyer-accept-order-popup__back__button"]';
    this.catalog_buyer_accept_order_popup_accept_order_button = '[data-testid="catalog-buyer-accept-order-popup__accept-order__button"]';
    // payment instruction
    this.cash_instructions_label = '[data-testid="catalog-buyer-order-tracking__payment-method__cash__label"]';
    this.cash_instructions_list = '[data-testid="catalog-buyer-order-tracking__payment-method__cash__list"] li span';
    this.bank_transfer_instructions_label = '[data-testid="catalog-buyer-order-tracking__payment-method__bank_transfer__label"]'
    this.bank_transfer_instructions_list = '[data-testid="catalog-buyer-order-tracking__payment-method__bank_transfer__list"] li span'
    this.bank_transfer_info_seller_phone = '[data-testid="catalog-buyer-order-tracking__payment-method__bank_transfer__seller-phone"]'
    this.bank_transfer_info_bank_name = '[data-testid="catalog-buyer-order-tracking__payment-method__bank_transfer__bank-name"]'
    this.bank_transfer_info_account_number = '[data-testid="catalog-buyer-order-tracking__payment-method__bank_transfer__bank-account-no"]'
    this.bank_transfer_info_copy_button = '[data-testid="catalog-buyer-order-tracking__payment-method__bank_transfer__button__copy"]'
    this.bank_transfer_info_bank_holder_name = '[data-testid="catalog-buyer-order-tracking__payment-method__bank_transfer__bank-owner-name"]'
    this.pembayaran_tempo_instructions_label = '[data-testid="catalog-buyer-order-tracking__payment-method__term_of_payment__label"]'
    this.pembayaran_tempo_instructions_list = '[data-testid="catalog-buyer-order-tracking__payment-method__term_of_payment__list"] li span'
    // notes input
    this.buyer_notes_title = '[data-testid="catalog-buyer-order-tracking__notes__title__text"]'
    this.buyer_notes_text = '[data-testid="catalog-buyer-order-tracking__notes__value__text"]'
    this.loyaltySuccessMessage = '[data-testid="undefined__text__content"]';
    this.loyaltyCTALink = '[data-testid="undefined__text__link"]';
    this.loyaltyPointAmount = '[data-testid="undefined__text__points-amount"]';
}

async validateOrderTrackingPageDisplayed(){
    await Promise.all([
        this.page.waitForNavigation({timeout:60000}),
        this.page.waitForLoadState('domcontentloaded',{timeout:60000})
    ]);
    // Check if the new URL starts with xendit url
    if (this.page.url().startsWith('https://c.market.staging.melaka.io/order')) {
        console.log(`Navigated to: ${this.page.url()}`);
    } else {
        console.error(`Unexpected URL: ${this.page.url()}`);
    }
}

async validateCashInstruction(){
    const instructions1 = 'Dalam metode pembayaran tunai, uang pembayaran harus segera diserahkan oleh pembeli kepada penjual.'
    const instructions2 = 'Pastikan bahwa penjual menerima uang pembayaran dari pembeli segera setelah transaksi selesai.'
    const instructions3 = 'Pemesanan akan segera diproses begitu transaksi dibuat'
    await expect(this.page.locator(this.cash_instructions_label)).toHaveText('Instruksi Pembayaran Tunai');
    await expect(this.page.locator(this.cash_instructions_list).nth(0)).toHaveText(instructions1);
    await expect(this.page.locator(this.cash_instructions_list).nth(1)).toHaveText(instructions2);
    await expect(this.page.locator(this.cash_instructions_list).nth(2)).toHaveText(instructions3);

}
async validateBankTransferInstruction(phone, bank_account){
    const instructions1 = 'Untuk pembelian dengan pembayaran bank transfer, pembeli perlu menyelesaikan pembayaran dengan cara mengirim uang ke akun bank penjual:'
    const instructions2 = 'Pembeli perlu memberitahu penjual ketika pembayaran sudah dilakukan. Hubungi Penjual via Nomor:'

    await expect(this.page.locator(this.bank_transfer_instructions_label)).toHaveText('Instruksi Pembayaran Bank Transfer');
    await expect(this.page.locator(this.bank_transfer_instructions_list).nth(0)).toHaveText(instructions1);
    await expect(this.page.locator(this.bank_transfer_instructions_list).nth(1)).toContainText(instructions2);
    await expect(this.page.locator(this.bank_transfer_info_seller_phone)).toHaveText(await phone)
    await expect(this.page.locator(this.bank_transfer_info_bank_name)).toHaveText(await bank_account.bank)
    await expect(this.page.locator(this.bank_transfer_info_account_number)).toHaveText(await bank_account.account_number)
    await expect(this.page.locator(this.bank_transfer_info_copy_button)).toBeVisible();
    await expect(this.page.locator(this.bank_transfer_info_bank_holder_name)).toHaveText(await bank_account.holder_name)
}
async validatePembayaranTempoInstruction(){
    // validate bank transfer instructions
    const instructions1 = 'Untuk pembelian dengan pembayaran tempo, pembeli bisa menyelesaikan pembayaran dalam tempo yang disepakati dengan penjual'
    const instructions2 = 'Pastikan penjual membuat kesepakatan pembayaran tempo dengan pembeli'
    const instructions3 = 'Pemesanan akan segera diproses begitu transaksi dibuat'

    await expect(this.page.locator(this.pembayaran_tempo_instructions_label)).toHaveText('Instruksi Pembayaran Tempo');
    await expect(this.page.locator(this.pembayaran_tempo_instructions_list).nth(0)).toHaveText(instructions1);
    await expect(this.page.locator(this.pembayaran_tempo_instructions_list).nth(1)).toContainText(instructions2);
    await expect(this.page.locator(this.pembayaran_tempo_instructions_list).nth(2)).toContainText(instructions3);
}

async validatePaymentInstruction(payment_method,phone ='',bank_account=''){
    switch (payment_method) {
        case 'Tunai':
            await this.validateCashInstruction();
            break;
        case 'Bank Transfer':
            await this.validateBankTransferInstruction(phone, bank_account);
            break;
        case 'Pembayaran Tempo':
            await this.validatePembayaranTempoInstruction();
            break;
        default:
            break;
    }
}

async validateProductList(products){
    await this.page.locator(this.catalog_buyer_order_tracking_order_total_product_text).click();
    // get product name in list
    let total_product = products.length
    // verify products
    for (let x = 0; x < total_product; x++)  {
        let product_name = await products[x].product_name+' - '+products[x].product_variant
        let price = (await products[x].product_price).replace(/\s/g, '')+ ' x'+products[x].quantity
        await expect(this.page.locator(this.catalog_buyer_order_tracking_order_list_product_name_text).nth(x)).toHaveText(product_name)
        await expect(this.page.locator(this.catalog_buyer_order_tracking_order_list_product_price_text).nth(x)).toHaveText(price)
    }
}

async validateOrderSummaryPage(order_data,phone ='',bank_account=''){
    await expect(this.page.locator('p').filter({ hasText: /^Detail Pesanan$/ })).toBeVisible();
    // status
    let order_status = await order_data.status.value
    await expect(this.page.locator(this.catalog_buyer_order_tracking_order_status)).toHaveText(order_status);
    await expect(this.page.locator(this.catalog_buyer_order_tracking_order_status_description)).toContainText(await order_data.status.desc);
    if (order_status=== 'Menunggu pembayaran dari pembeli'){
        await expect(this.page.locator(this.catalog_buyer_order_tracking_order_status_description)).toContainText('agar pesanan dapat diproses dan tidak dibatalkan secara otomatis.');
    } else {
        // see details shipment link
        await expect(this.page.locator(this.catalog_buyer_order_tracking_see_shipping_details_button)).toHaveText('Lihat Detail Pengiriman');
    }
    // order id
    await expect(this.page.locator(this.catalog_buyer_order_tracking_order_id_title)).toHaveText('Order ID');
    await expect(this.page.locator(this.catalog_buyer_order_tracking_order_id_value)).toBeVisible();
    await expect(this.page.locator(this.catalog_buyer_order_tracking_order_id_copy_button)).toBeVisible();
    // total payment
    await expect(this.page.locator(this.catalog_buyer_order_tracking_total_payment_title)).toHaveText('Total Pembayaran');
    await expect(this.page.locator(this.catalog_buyer_order_tracking_total_payment_value)).toHaveText(await order_data.total_payment);
    // status payment
    await expect(this.page.locator(this.catalog_buyer_order_tracking_payment_status_title)).toHaveText('Status Pembayaran');
    await expect(this.page.locator(this.catalog_buyer_order_tracking_payment_status_label)).toHaveText(await order_data.status_payment);
    // sent to WA button
    await expect(this.page.locator(this.catalog_buyer_order_tracking_sent_to_whatsapp_button)).toBeVisible();
    // payment instruction
    await this.validatePaymentInstruction(await order_data.payment_method,phone,bank_account);
    // status shipment
    // total product
    await expect(this.page.locator(this.catalog_buyer_order_tracking_order_total_product_text)).toHaveText(await order_data.total_product + ' produk');
    // list product
    await expect(this.page.locator(this.catalog_buyer_order_tracking_order_details_section_title)).toHaveText('Detail Pesanan');
    await this.validateProductList(order_data.products);
    // footer
    await expect(this.page.locator(this.catalog_buyer_order_tracking_contact_seller_text)).toContainText('Ada pertanyaan mengenai produk dan pesananmu?');
    await expect(this.page.locator(this.catalog_buyer_order_tracking_contact_seller_link)).toHaveText('Hubungi Penjual');
    await expect(this.page.locator(this.catalog_buyer_order_tracking_contact_cs_text)).toContainText('Perlu bantuan lainnya?');
    await expect(this.page.locator(this.catalog_buyer_order_tracking_contact_cs_link)).toHaveText('Hubungi CS');
}

async copyOrderId(){
    await this.page.waitForSelector(this.catalog_buyer_order_tracking_order_id_value);
    const orderId = await this.page.locator(this.catalog_buyer_order_tracking_order_id_value).textContent();
    return orderId
}

async validateBuyerNotes(notes){
    await this.page.waitForSelector(this.buyer_notes_text);
    await expect(this.page.locator(this.buyer_notes_text)).toHaveText(notes);
}

async validateBuyerNotesEmpty(){
    await this.page.waitForSelector(this.buyer_notes_title);
    await expect(this.page.locator(this.buyer_notes_text)).toBeHidden();
}

async getUrlOrderTrackingPage(){
    const currentURL = await this.page.url();
    console.log('URL Saat Ini:', currentURL);
    return currentURL

}

async verifyLoyaltyRewardMessage() {
    console.log("----------- Step: verifyLoyaltyRewardMessage ------------");
  
    // Verifikasi teks yang muncul
    await expect(this.page.locator(this.loyaltySuccessMessage)).toHaveText(
      'Daftarkan akunmu di Program Loyalti luxcrime dan dapatkan poin untuk ditukar dengan voucher belanja.'
    );

    const text = await this.page.textContent(this.loyaltySuccessMessage);
    console.log('text: ',text)
  
    // Verifikasi teks CTA
    await expect(this.page.locator(this.loyaltyCTALink)).toHaveText('Daftar Program Loyalti luxcrime');
  
    // Klik CTA
    await this.page.click(this.loyaltyCTALink);
  
    // Verifikasi redirect URL
    await expect(this.page).toHaveURL('https://luxcrime.loyalty.staging.melaka.io/register');
}

async verifyLoyaltyPointsReceivedMessage(OrderPointData) {
    console.log("----------- Step: verifyLoyaltyPointsReceivedMessage ------------");
  
    // Verifikasi message
    await expect(this.page.locator(this.loyaltySuccessMessage)).toContainText('Selamat! Kamu dapat');
    await expect(this.page.locator(this.loyaltySuccessMessage)).toContainText('Poin aktif setelah konfirmasi terima produk via email');
    await expect(this.page.locator(this.loyaltySuccessMessage)).toContainText('tukar poin dengan voucher di Program Loyalti');
  
    // Ambil jumlah poin dari message
    const pointText =parseInt((await this.page.textContent(this.loyaltyPointAmount)).split(" ")[0], 10);
    OrderPointData.pointEarned = pointText;

    // Ambil Order ID
    const orderId = await this.page.textContent(this.catalog_buyer_order_tracking_order_id_value);
    OrderPointData.orderId = orderId;
    console.log('Loyalty Point:', pointText);
    console.log('Order ID:', orderId);

    // Hitung poin loyalti yang seharusnya didapat
    const totalPaymentText = await this.page.textContent(this.catalog_buyer_order_tracking_total_payment_value);
    const totalPayment = parseInt(totalPaymentText.replace(/\D/g, ""));
    const expectedPoints = Math.floor(totalPayment / 200000 * 20);

    // Verifikasi poin yang diterima sesuai dengan perhitungan
    expect(expectedPoints).toEqual(OrderPointData.pointEarned);
    console.log('Loyalty Point yang diperoleh:', expectedPoints);


    // Verifikasi teks CTA
    await expect(this.page.locator(this.loyaltyCTALink)).toHaveText('Ke Program Loyalti luxcrime');
  
    // Klik CTA
    await this.page.click(this.loyaltyCTALink);
  
    // Verifikasi redirect URL
    await expect(this.page).toHaveURL('https://luxcrime.loyalty.staging.melaka.io/');
}

async verifyLoyaltyRewardMessageNotPresent() {
    console.log("----------- Step: verifyLoyaltyRewardMessageNotPresent ------------");

    await expect(this.page.locator(this.loyaltySuccessMessage)).toHaveCount(0);

}


}

module.exports = {MelakaCatalogBuyerOrderTrackingPage};