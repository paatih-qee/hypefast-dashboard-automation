const { expect } = require("@playwright/test");

class MelakaCatalogBuyerPaymentInfoPage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    this.catalog_buyer_delivery_info_header = '[data-testid="catalog-melaka-promotion_buyer_checkout__text__header"]';
    this.catalog_buyer_step_delivery_info = '[data-testid="__confirmation-stepper__step-1"]'
    this.catalog_buyer_step_shipping = '[data-testid="__confirmation-stepper__step-2"]'
    this.catalog_buyer_step_payment = '[data-testid="__confirmation-stepper__step-3"]'
    this.catalog_buyer_shipping_info_edit_delivery_info_button = 'svg.cursor-pointer';
    // instruction
    this.cash_radio_button = '[data-testid="catalog-melaka-promotion_buyer_checkout__radio__cash"]';
    this.bank_transfer_radio_button = '[data-testid="catalog-melaka-promotion_buyer_checkout__radio__bank_transfer"]';
    this.pembayaran_tempo_radio_button = '[data-testid="catalog-melaka-promotion_buyer_checkout__radio__term_of_payment"]';
    this.cash_instructions_label = '[data-testid="catalog-melaka-promotion_buyer_checkout__payment-method__cash__label"]';
    this.bank_transfer_instructions_label = '[data-testid="catalog-melaka-promotion_buyer_checkout__payment-method__bank_transfer__label"]';
    this.pembayaran_tempo_instructions_label = '[data-testid="catalog-melaka-promotion_buyer_checkout__payment-method__term_of_payment__label"]';
    this.cash_instructions_list = '[data-testid="catalog-melaka-promotion_buyer_checkout__payment-method__cash__list"] li span';
    this.bank_transfer_instructions_list = '[data-testid="catalog-melaka-promotion_buyer_checkout__payment-method__bank_transfer__list"] li span';
    this.pembayaran_tempo_instructions_list = '[data-testid="catalog-melaka-promotion_buyer_checkout__payment-method__term_of_payment__list"] li span';
    this.bank_transfer_info_seller_phone = '[data-testid="catalog-melaka-promotion_buyer_checkout__payment-method__bank_transfer__seller-phone"]';
    this.bank_transfer_info_bank_name = '[data-testid="catalog-melaka-promotion_buyer_checkout__payment-method__bank_transfer__bank-name"]';
    this.bank_transfer_info_account_number = '[data-testid="catalog-melaka-promotion_buyer_checkout__payment-method__bank_transfer__bank-account-no"]';
    this.bank_transfer_info_copy_button = '[data-testid="catalog-melaka-promotion_buyer_checkout__payment-method__bank_transfer__button__copy"]';
    this.bank_transfer_info_bank_holder_name = '[data-testid="catalog-melaka-promotion_buyer_checkout__payment-method__bank_transfer__bank-owner-name"]';
    this.bayar_sekarang_button = '[data-testid="__button__checkout"]';

    this.title_page = '[data-testid="__confirmation-stepper__step-3"]'
    this.email_information = 'xpath=/html/body/div/div/div[2]/div[1]/div/div/div[3]/div[1]/div/div[1]/div/div[1]/p'
    this.address_data = 'xpath=/html/body/div/div/div[2]/div[1]/div/div/div[3]/div[1]/div/div[1]/div/div[3]/p'

    this.virtual_account_tab = '[data-testid="catalog-melaka-promotion_buyer_checkout__input__payment-method__category__text"]'
    this.ewallet_account_tab = '[data-testid="catalog-melaka-promotion_buyer_checkout__input__payment-method__category__text"]'
    this.qris_account_tab = '[data-testid="catalog-melaka-promotion_buyer_checkout__input__payment-method__category__text"]'

    this.Bank_BCA = '[data-testid="catalog-melaka-promotion_buyer_checkout__input__payment-method-BCA__radio-input"]'
    this.OvO = '[data-testid="catalog-melaka-promotion_buyer_checkout__input__payment-method-OVO__radio-input"]'
    this.QRIS = '[data-testid="catalog-melaka-promotion_buyer_checkout__input__payment-method-QRIS__radio-input"]'

    this.shipping_cost = '[data-testid="catalog-buyer-shipping-info__Rp 9.000"]'
    this.shipping_cost_in_detail_pesanan = '[data-testid="catalog-melaka-promotion_buyer_checkout__shipping_fee"]'
    this.product_name_in_cart = '[data-testid="catalog-melaka-promotion_buyer_checkout__product_name"]'
    this.total_price_per_product_in_atc = '[data-testid="catalog-melaka-promotion_buyer_checkout__product_subtotal_item"]'
    this.Subtotal_Harga_Produk = '[data-testid="catalog-melaka-promotion_buyer_checkout__product_subtotal_order"]'
    this.total_discount_and_promotion = 'xpath=/html/body/div/div/div[2]/div[1]/div/div/div[3]/div[2]/div[1]/div[3]/button/div/span[2]'
    this.discount_and_promotion_detail = 'xpath=/html/body/div/div/div[2]/div[1]/div/div/div[3]/div[2]/div[1]/div[3]/div[3]/div/div/span'
    this.total_pembayaran = '[data-testid="catalog-melaka-promotion_buyer_checkout__total_payment"]'
    this.biaya_layanan = '[data-testid="catalog-melaka-promotion_buyer_checkout__service_fee"]'
    this.TnC_checkbox = '[data-testid="__text"]'
    this.total_pembayaran_footer = '[data-testid="__text__total-price"]'
    this.order_loading_screen = '[data-testid="catalog-melaka-promotion_buyer_checkout__loading__title"]'

}

async sellerChoosePaymentMetode(PaymentMetode){
    console.log("")
    console.log(" --------------- ada ada di step : sellerChoosePaymentMetode -----------------")
    console.log("")

    console.log(PaymentMetode.type)


    if (PaymentMetode.type === 'Tunai'){
        await this.page.waitForTimeout(900)
        await this.page.click(this.cash_radio_button)
        await this.page.waitForTimeout(3000)
    }

    if (PaymentMetode.type === 'Bank Transfer'){
        await this.page.waitForTimeout(900)
        await this.page.click(this.bank_transfer_radio_button)
        await this.page.waitForTimeout(3000)
    }

    if (PaymentMetode.type === 'Tempo'){
        
        await this.page.waitForTimeout(900)
        await this.page.click(this.pembayaran_tempo_radio_button)
        await this.page.waitForTimeout(3000)
    }
}

async buyerValideteIncludepaymentFee(OrderData){
    await this.page.waitForTimeout(2000); 

    console.log("")
    console.log(" --------------- ada ada di step : buyerValideteIncludepaymentFee -----------------")

    await this.page.waitForTimeout(1000); 

    var biaya_layanan = await this.page.textContent(this.biaya_layanan);
    var total_pembayaran = await this.page.textContent(this.total_pembayaran);
    var total_pembayaran_int = parseInt(total_pembayaran.replace(/\D/g, ""));
    console.log("total_pembayaran_int = "+ total_pembayaran_int)
    console.log("Biaya Layanan = "+ biaya_layanan)


    if (biaya_layanan === "Gratis!")
    {
    OrderData.serviceFee = biaya_layanan
    console.log('biaya_layanan  = ' + biaya_layanan )

    OrderData.serviceFee = "Gratis!"

    var totalpayment = total_pembayaran_int
    OrderData.total_price = totalpayment

    }
    else
    {
    var biaya_layanan_int = parseInt(biaya_layanan.replace(/\D/g, ""));
    console.log('biaya_layanan_int  ' + biaya_layanan_int )

    var totalpayment = OrderData.paymenIncludeCoureerFee + biaya_layanan_int
    console.log('totalpayment  ' + totalpayment )
    expect(totalpayment).toEqual(total_pembayaran_int);

    OrderData.serviceFee = biaya_layanan_int
    OrderData.total_price = totalpayment


    }
}

async buyerValidatePriceDibayarOlehBuyer(OrderData){
    await this.page.waitForTimeout(1000); 
    var shipping_cost_in_detail_pesanan = await this.page.textContent(this.shipping_cost_in_detail_pesanan);
    var shipping_cost_in_detail_pesanan_int = parseInt(shipping_cost_in_detail_pesanan.replace(/\D/g, ""));
    expect(shipping_cost_in_detail_pesanan_int).toEqual(OrderData.shiping_cost);

    await this.page.waitForTimeout(1000); 

    var product_name1 = await this.page.textContent(this.product_name_in_cart+">> nth=0");
    var product_name2 = await this.page.textContent(this.product_name_in_cart+">> nth=1");
    
    var total_price_per_product_in_atc_product_1= await this.page.textContent(this.total_price_per_product_in_atc+">> nth=0");
    var total_price_per_product_in_atc_product_1_int = parseInt(total_price_per_product_in_atc_product_1.replace(/\D/g, ""));

    var total_price_per_product_in_atc_product_2= await this.page.textContent(this.total_price_per_product_in_atc+">> nth=1");
    var total_price_per_product_in_atc_product_2_int = parseInt(total_price_per_product_in_atc_product_2.replace(/\D/g, ""));

    console.log('Produk 1 : ' + product_name1 )
    console.log('Produk 2 : ' + product_name2 )
    console.log('Harga Produk 1 : ' + total_price_per_product_in_atc_product_1_int )
    console.log('Harga Produk 2 : ' + total_price_per_product_in_atc_product_2_int )

    var Subtotal_Harga_Produk= await this.page.textContent(this.Subtotal_Harga_Produk);
    var Subtotal_Harga_Produk_int = parseInt(Subtotal_Harga_Produk.replace(/\D/g, ""));
    console.log('Sub Total Harga : ' + Subtotal_Harga_Produk_int )

    var total_discount_and_promotion= await this.page.textContent(this.total_discount_and_promotion);
    var total_discount_and_promotion_int = parseInt(total_discount_and_promotion.replace(/\D/g, ""));
    console.log('total discount and promotion : ' + total_discount_and_promotion )

    var discount_and_promotion_detail= await this.page.textContent(this.discount_and_promotion_detail);
    var discount_and_promotion_detail_int = parseInt(discount_and_promotion_detail.replace(/\D/g, ""));
    console.log('detail discount and promotion : ' + discount_and_promotion_detail_int )

    var total_pembayaran= await this.page.textContent(this.total_pembayaran);
    var total_pembayaran_int = parseInt(total_pembayaran.replace(/\D/g, ""));
    console.log('total pembayaran: ' + total_pembayaran_int )

    var biaya_layanan= await this.page.textContent(this.biaya_layanan);
    var biaya_layanan_int = parseInt(biaya_layanan.replace(/\D/g, ""));
    console.log('total service Fee: ' + biaya_layanan_int )
    OrderData.service_fee = biaya_layanan_int

    var calculation = Subtotal_Harga_Produk_int + shipping_cost_in_detail_pesanan_int - total_discount_and_promotion_int + biaya_layanan_int
    console.log('total calculation : ' + calculation )
    expect(calculation).toEqual(total_pembayaran_int);

    var total_pembayaran_footer= await this.page.textContent(this.total_pembayaran_footer);
    var total_pembayaran_footer_int = parseInt(total_pembayaran_footer.replace(/\D/g, ""));
    console.log('total pembayaran di footer : ' + total_pembayaran_footer )

    expect(calculation).toEqual(total_pembayaran_footer_int);

    OrderData.total_price = calculation
}
async buyerValidateCustomerData(CustomerData){
    var title_page =  await this.page.textContent(this.title_page);
    console.log('selamat anada ada di step selanjutnya : ' + title_page )
    expect(title_page).toEqual('3Pembayaran');

    var email_information = await this.page.textContent(this.email_information);
    expect(email_information).toEqual(CustomerData.email); 

    var metode_pengiriman = await this.page.textContent(this.address_data);
    expect(metode_pengiriman).toEqual(CustomerData.addres);

    console.log('alamat : ' + metode_pengiriman )
}
async buyerChoosePaymentMetode(PaymentMetode){
    if (PaymentMetode.type === 'Virtual Account') {
        await this.page.click(this.virtual_account_tab)// Replace with the actual selector for the transfer button
        await this.page.waitForTimeout(1000)
      } else if (PaymentMetode.type === 'ewallet') {
        await this.page.click(ewallet_account_tab);
        await this.page.waitForTimeout(1000) // Replace with the actual selector for the cash button
      } else if (PaymentMetode.type === 'qris') {
        await this.page.click(qris_account_tab); // Replace with the actual selector for the tempo button
        await this.page.waitForTimeout(1000)
      } else {
        console.error('************ Invalid choice ***************');
        await this.browser.close();
      }

      if (PaymentMetode.payment_partner === 'BCA') {
        await this.page.click(this.Bank_BCA)// Replace with the actual selector for the transfer button
        await this.page.waitForTimeout(1000)
      } else if (PaymentMetode.payment_partner === 'Ovo') {
        await this.page.click(OvO); // Replace with the actual selector for the cash button
        await this.page.waitForTimeout(1000)
      } else if (PaymentMetode.payment_partner === 'qris') {
        await this.page.click(QRIS); // Replace with the actual selector for the tempo button
        await this.page.waitForTimeout(1000)
      } else {
        console.error('************ Invalid choice payment channel***************');
        await this.browser.close();
      }

}

async buyerClickTnC(){
    await this.page.click(this.TnC_checkbox)
}
async buyerClickConfirmationOrder(){
    console.log("")
    console.log(" --------------- ada ada di step : buyerClickConfirmationOrder -----------------")
    console.log("")

    await this.page.waitForTimeout(1000)
    await this.page.click(this.bayar_sekarang_button)

    // Tunggu loading screen muncul
    await this.page.waitForSelector(this.order_loading_screen, { state: 'visible', timeout: 2000 });
    console.log("Loading screen muncul saat checkout");

    // Tunggu loading screen hilang
    await this.page.waitForSelector(this.order_loading_screen, { state: 'hidden', timeout: 10000 });
}

async validateDefaultPaymentInfoPageHeader(shipping){
    if (shipping === 'Manual Shipment'){
        await expect(this.page.locator(this.catalog_buyer_delivery_info_header)).toHaveText('Konfirmasi Pesanan');
        await expect(this.page.locator(this.catalog_buyer_step_delivery_info + ' span').nth(1)).toHaveText('Informasi Pesanan');
        await expect(this.page.locator(this.catalog_buyer_step_delivery_info + ' span').nth(0)).toHaveAttribute('class', /bg-green-700/);
        await expect(this.page.locator(this.catalog_buyer_step_shipping + ' span').nth(1)).toHaveText('Pengiriman');
        await expect(this.page.locator(this.catalog_buyer_step_shipping + ' span').nth(0)).toHaveAttribute('class', /bg-green-700/);
        await expect(this.page.locator(this.catalog_buyer_step_payment + ' span').nth(2)).toHaveText('Pembayaran');
        await expect(this.page.locator(this.catalog_buyer_step_payment + ' span').nth(1)).toHaveText('3');
        await expect(this.page.locator(this.catalog_buyer_step_payment + ' span').nth(0)).toHaveAttribute('class', /bg-blue-B700/);
    } else {
        await expect(this.page.locator(this.catalog_buyer_delivery_info_header)).toHaveText('Konfirmasi Pesanan');
        await expect(this.page.locator(this.catalog_buyer_step_delivery_info + ' span').nth(1)).toHaveText('Informasi Pesanan');
        await expect(this.page.locator(this.catalog_buyer_step_delivery_info + ' span').nth(0)).toHaveAttribute('class', /bg-green-700/);
        await expect(this.page.locator(this.catalog_buyer_step_shipping + ' span').nth(2)).toHaveText('Pembayaran');
        await expect(this.page.locator(this.catalog_buyer_step_shipping + ' span').nth(1)).toHaveText('2');
        await expect(this.page.locator(this.catalog_buyer_step_shipping + ' span').nth(0)).toHaveAttribute('class', /bg-blue-B700/);
    }
}

async validateRecipientDeliveryInfoValue(email, address=''){
    await expect(this.page.getByText('Hubungi')).toBeVisible();
    await expect(this.page.getByText(email)).toBeVisible()
    await expect(this.page.locator(this.catalog_buyer_shipping_info_edit_delivery_info_button).nth(0)).toBeVisible();
    if (address===''){
        await expect(this.page.getByText('Pengiriman')).toBeVisible();
        await expect(this.page.getByTitle('Diterima Di Tempat')).toBeVisible();
    } else{
        await expect(this.page.getByText('Dikirim ke')).toBeVisible();
        await expect(this.page.getByText(address)).toBeVisible();
        await expect(this.page.locator(this.catalog_buyer_shipping_info_edit_delivery_info_button).nth(1)).toBeVisible()
        await expect(this.page.getByText('Pengiriman').nth(1)).toBeVisible();
        await expect(this.page.getByText('Dengan Pengiriman')).toBeVisible();
        await expect(this.page.locator(this.catalog_buyer_shipping_info_edit_delivery_info_button).nth(2)).toBeVisible()
    }
}

async validatePaymentInfoSection(){
    await expect(this.page.getByText('Pilih Pembayaran')).toBeVisible()
}

async validateCashInstructions(){
    // validate cash instructions
    const instructions1 = 'Dalam metode pembayaran tunai, uang pembayaran harus segera diserahkan oleh pembeli kepada penjual.'
    const instructions2 = 'Pastikan bahwa penjual menerima uang pembayaran dari pembeli segera setelah transaksi selesai.'
    const instructions3 = 'Pemesanan akan segera diproses begitu transaksi dibuat'
    await this.page.locator(this.cash_radio_button).click();
    await this.page.waitForSelector(this.cash_instructions_label);
    await expect(this.page.locator(this.cash_instructions_label)).toHaveText('Instruksi Pembayaran Tunai');
    await expect(this.page.locator(this.cash_instructions_list).nth(0)).toHaveText(instructions1);
    await expect(this.page.locator(this.cash_instructions_list).nth(1)).toHaveText(instructions2);
    await expect(this.page.locator(this.cash_instructions_list).nth(2)).toHaveText(instructions3);
}

async validateBankTransferInstructions(phone, bank_account){
    // validate bank transfer instructions
    const instructions1 = 'Untuk pembelian dengan pembayaran bank transfer, pembeli perlu menyelesaikan pembayaran dengan cara mengirim uang ke akun bank penjual:'
    const instructions2 = 'Pembeli perlu memberitahu penjual ketika pembayaran sudah dilakukan. Hubungi Penjual via Nomor:'

    await this.page.locator(this.bank_transfer_radio_button).click();
    await this.page.waitForSelector(this.bank_transfer_instructions_label);
    await expect(this.page.locator(this.bank_transfer_instructions_label)).toHaveText('Instruksi Pembayaran Bank Transfer');
    await expect(this.page.locator(this.bank_transfer_instructions_list).nth(0)).toHaveText(instructions1);
    await expect(this.page.locator(this.bank_transfer_instructions_list).nth(1)).toContainText(instructions2);
    await expect(this.page.locator(this.bank_transfer_info_seller_phone)).toHaveText(await phone)
    await expect(this.page.locator(this.bank_transfer_info_bank_name)).toHaveText(await bank_account.bank)
    await expect(this.page.locator(this.bank_transfer_info_account_number)).toHaveText(await bank_account.account_number)
    await expect(this.page.locator(this.bank_transfer_info_copy_button)).toBeVisible();
    await expect(this.page.locator(this.bank_transfer_info_bank_holder_name)).toHaveText(await bank_account.holder_name)
}

async validatePembayaranTempoInstructions(){
    // validate bank transfer instructions
    const instructions1 = 'Untuk pembelian dengan pembayaran tempo, pembeli bisa menyelesaikan pembayaran dalam tempo yang disepakati dengan penjual'
    const instructions2 = 'Pastikan penjual membuat kesepakatan pembayaran tempo dengan pembeli'
    const instructions3 = 'Pemesanan akan segera diproses begitu transaksi dibuat'

    await this.page.locator(this.pembayaran_tempo_radio_button).click();
    await this.page.waitForSelector(this.pembayaran_tempo_instructions_label);
    await expect(this.page.locator(this.pembayaran_tempo_instructions_label)).toHaveText('Instruksi Pembayaran Tempo');
    await expect(this.page.locator(this.pembayaran_tempo_instructions_list).nth(0)).toHaveText(instructions1);
    await expect(this.page.locator(this.pembayaran_tempo_instructions_list).nth(1)).toContainText(instructions2);
    await expect(this.page.locator(this.pembayaran_tempo_instructions_list).nth(2)).toContainText(instructions3);
}

async validatePaymentAvailable(payments){
    // validate payment availability
    for (const payment of payments) {
        switch (payment) {
            case 'Cash':
                await this.page.waitForSelector(this.cash_radio_button);
                await expect(this.page.locator(this.cash_radio_button)).toBeVisible();
                await expect(this.page.locator(this.cash_radio_button+' ~ label')).toHaveText('Tunai');
                break;
            case 'Bank Transfer':
                await this.page.waitForSelector(this.bank_transfer_radio_button);
                await expect(this.page.locator(this.bank_transfer_radio_button)).toBeVisible();
                await expect(this.page.locator(this.bank_transfer_radio_button+' ~ label')).toHaveText('Bank Transfer');
                break;
            case 'Pembayaran Tempo':
                await this.page.waitForSelector(this.pembayaran_tempo_radio_button);
                await expect(this.page.locator(this.pembayaran_tempo_radio_button)).toBeVisible();
                await expect(this.page.locator(this.pembayaran_tempo_radio_button+' ~ label')).toHaveText('Pembayaran Tempo');
                break;
            default:
                break;
        }
    }
}

async validatePaymentNotAvailable(payments){
    // validate payment availability
    for (const payment of payments) {
        switch (payment) {
            case 'Cash':
                await expect(this.page.locator(this.cash_radio_button)).not.toBeVisible();
                break;
            case 'Bank Transfer':
                await expect(this.page.locator(this.bank_transfer_radio_button)).not.toBeVisible();
                break;
            case 'Pembayaran Tempo':
                await expect(this.page.locator(this.pembayaran_tempo_radio_button)).not.toBeVisible();
                break;
            default:
                break;
        }
    }
}

async selectPaymentMethod(payment){
    switch (payment) {
        case 'Cash':
            await this.page.waitForSelector(this.cash_instructions_label);
            await this.page.locator(this.cash_instructions_label).click();
            break;
        case 'Bank Transfer':
            await this.page.waitForSelector(this.bank_transfer_instructions_label);
            await this.page.locator(this.bank_transfer_instructions_label).click();
            break;
        case 'Pembayaran Tempo':
            await this.page.waitForSelector(this.pembayaran_tempo_instructions_label);
            await this.page.locator(this.pembayaran_tempo_instructions_label).click();
            break;
        default:
            break;
    }
}

async clickBayarSekarang(){
    await this.page.locator(this.bayar_sekarang_button).click();
}

async clickDisclaimerChecbox(){
    await this.page.getByLabel('Syarat dan Ketentuan').check();
}

}

module.exports = {MelakaCatalogBuyerPaymentInfoPage};