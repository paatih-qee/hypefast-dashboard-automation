const { expect } = require("@playwright/test");

class MelakaCatalogPromotionBuyerPaymentPage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    // Locators
    this.promotion_melaka_catalog_buyer_payment_order_header = '[data-testid="catalog-melaka-promotion_buyer_payment__text__header"]';
    this.promotion_melaka_catalog_buyer_payment_order_success_notification_title = '[data-testid="catalog-melaka-promotion_buyer_payment__text__success-order-notification-title"]';
    this.promotion_melaka_catalog_buyer_payment_order_success_notification_description = '[data-testid="catalog-melaka-promotion_buyer_payment__text__success-order-notification-description"]';
    this.promotion_melaka_catalog_buyer_payment_order_id_label = '[data-testid="catalog-melaka-promotion_buyer_payment__text__order-id-label"]';
    this.promotion_melaka_catalog_buyer_payment_order_id_value = '[data-testid="catalog-melaka-promotion_buyer_payment__text__order-id-value"]';
    this.promotion_melaka_catalog_buyer_payment_order_id_copy_button = '[data-testid="catalog-melaka-promotion_buyer_payment__button__order-id-copy"]';
    this.promotion_melaka_catalog_buyer_payment_total_payment_label = '[data-testid="catalog-melaka-promotion_buyer_payment__text__total-payment-label"]';
    this.promotion_melaka_catalog_buyer_payment_total_payment_value = '[data-testid="catalog-melaka-promotion_buyer_payment__text__total-payment-value"]';
    this.promotion_melaka_catalog_buyer_payment_contact_seller_whatsapp_info = '[data-testid="catalog-melaka-promotion_buyer_payment__text__contact-seller-whatsapp-info"]';
    this.promotion_melaka_catalog_buyer_payment_contact_seller_whatsapp_link = '[data-testid="catalog-melaka-promotion_buyer_payment__link__contact-seller-whatsapp-link"]';
    this.promotion_melaka_catalog_buyer_payment_contact_cs_link = '[data-testid="catalog-melaka-promotion_buyer_payment__link__contact-cs-link"]';
    this.promotion_melaka_catalog_buyer_payment_paynow_info = '[data-testid="catalog-melaka-promotion_buyer_payment__text__paynow-info"]';
    this.promotion_melaka_catalog_buyer_payment_paynow_see_more_detail_link = '[data-testid="catalog-melaka-promotion_buyer_payment__link__paynow-see-more-detail"]';
    this.promotion_melaka_catalog_buyer_payment_paylater_info = '[data-testid="catalog-melaka-promotion_buyer_payment__text__paylater-info"]';
    this.promotion_melaka_catalog_buyer_payment_paylater_see_more_detail_link = '[data-testid="catalog-melaka-promotion_buyer_payment__link__paylater-see-more-detail"]';

    //new
    this.title_page = '[data-testid="__confirmation-stepper__step-2"]'

    this.email_information = 'xpath=/html/body/div/div/div[2]/div[1]/div/div/div[3]/div[1]/div/div[1]/div/div[1]/p'
    this.metode_pengiriman = '[data-testid="catalog-buyer-shipping-info__method"]'
    this.checkbox_tnc = 'xpath=/html/body/div/div/div[2]/div[1]/div/div/div[3]/div[2]/div[2]/div/input'

    this.product_name_in_cart = '[data-testid="catalog-melaka-promotion_buyer_checkout__product_name"]'
    this.price_and_qtt_product_in_checkout = '[data-testid="catalog-melaka-promotion_buyer_checkout__product_priceqty"]'
    this.total_price_per_product_in_atc = '[data-testid="catalog-melaka-promotion_buyer_checkout__product_subtotal_item"]'
    this.Subtotal_Harga_Produk = '[data-testid="catalog-melaka-promotion_buyer_checkout__product_subtotal_order"]'
    this.total_pembayaran = '[data-testid="catalog-melaka-promotion_buyer_checkout__total_payment"]'
    this.biaya_layanan = '[data-testid="catalog-melaka-promotion_buyer_checkout__service_fee"]'
    this.ongkos_kirim = '[data-testid="catalog-melaka-promotion_buyer_checkout__shipping_fee"]'
    this.total_pembayaran_footer = '[data-testid="__text__total-price"]'

    this.lanjutkan_button = '[data-testid="__button__checkout"]'

    this.shiping_Information = 'xpath=//html/body/div/div/div[2]/div[1]/div/div/div[3]/div[1]/div/div[1]/div/div[3]/p'

    this.payment_metode_tunai_radio_button = '[data-testid="catalog-melaka-promotion_buyer_checkout__radio__cash"]'
    this.payment_metode_transfer_radio_button = '[data-testid="catalog-melaka-promotion_buyer_checkout__radio__bank_transfer"]'
    this.payment_metode_tempo_radio_button = '[data-testid="catalog-melaka-promotion_buyer_checkout__radio__term_of_payment"]'
    this.product_variant_name_in_cart = '[data-testid="catalog-melaka-promotion_buyer_checkout__variant_name"]'
    
    this.original_product_price = '[data-testid="catalog-melaka-promotion_buyer_checkout__product__original-price"]'
    this.final_product_price = '[data-testid="catalog-melaka-promotion_buyer_checkout__product-price"]'
    this.sub_total_product_price = '[data-testid="catalog-melaka-promotion_buyer_checkout__product__subtotal-item"]'
}

async selsValidateInformationShiping(CustomerData){
    var title_page =  await this.page.textContent(this.title_page);
    console.log('selamat anada ada di step selanjutnya : ' + title_page )
    expect(title_page).toEqual('2Pembayaran'); 

    var email_information = await this.page.textContent(this.email_information);
    expect(email_information).toEqual(CustomerData.email); 

    var shiping_Information = await this.page.textContent(this.shiping_Information);
    expect(shiping_Information).toEqual('Diterima Di Tempat'); 
}

async selsChoosePaymentMetode(PaymentMetode){
    if (PaymentMetode.type == 'Tunai'){
        await this.page.click(this.payment_metode_tunai_radio_button)
    }
    if (PaymentMetode.type == 'Transfer'){
        await this.page.click(this.payment_metode_transfer_radio_button)
    }
    if (PaymentMetode.type =='Tempo'){
        await this.page.click(this.payment_metode_tempo_radio_button)
    }
}

async selsClickButtonKonfirmasiButton(){
    await this.page.click(this.lanjutkan_button)
}
async selsClickLanjutkanButton(){
    await this.page.click(this.lanjutkan_button)
}

async selsClickTnC(){
    await this.page.click(this.checkbox_tnc)

}

async selsValidateCustomerData(CustomerData){
    var title_page =  await this.page.textContent(this.title_page);
    console.log('selamat anada ada di step selanjutnya : ' + title_page )
    expect(title_page).toEqual('2Pembayaran');

    var email_information = await this.page.textContent(this.email_information);
    expect(email_information).toEqual(CustomerData.email); 

    var metode_pengiriman = await this.page.textContent(this.metode_pengiriman);
    expect(metode_pengiriman).toEqual('Diterima Di Tempat');
}
async selsValidateFirstProduct(DiscountPrice,ProductData){
    await this.page.waitForTimeout(1000); 

    var product_name1 = await this.page.textContent(this.product_name_in_cart+">> nth=0");
    console.log('nama prodak  pertama di informasi page  = ' + product_name1)
    try {
        var product_variant1_name_in_cart = await this.page.textContent(this.product_variant_name_in_cart+">> nth=0")
        console.log('nama prodak varian pertama = ' + product_variant1_name_in_cart)
        expect(product_variant1_name_in_cart).toEqual(ProductData.varian_product_name2);
      } catch (error) {
        console.log('GAPUNYA VARIAN');
      }
    try {
        var original_product_price = await this.page.textContent(this.original_product_price);
        var original_product_price_int = parseInt(original_product_price.replace(/\D/g, ""));
        console.log('harga coret varian pertama = ' + original_product_price_int)
        expect(original_product_price_int).toEqual(ProductData.initial_price_product1);
      } catch (error) {
        console.log('GAPUNYA ADA HARGA CORET');
      }
    try {
        var final_product_price = await this.page.textContent(this.final_product_price);
        var final_product_price_int = parseInt(final_product_price.replace(/\D/g, ""));
        console.log('harga varian pertama = ' + final_product_price_int)
        expect(final_product_price_int).toEqual(DiscountPrice.discount1);
      } catch (error) {
        console.log('GAPUNYA ADA HARGA CORET');
      }

      var sub_total_product_price = await this.page.textContent(this.sub_total_product_price);
      var sub_total_product_price_int = parseInt(sub_total_product_price.replace(/\D/g, ""));
      console.log('harga final varian pertama = ' + sub_total_product_price_int)
      expect(sub_total_product_price_int).toEqual(DiscountPrice.discount1);

}
async selsValidatePrice(DiscountPrice,ProductData){
    await this.page.waitForTimeout(1000); 

    var product_name1 = await this.page.textContent(this.product_name_in_cart+">> nth=0");
    console.log('nama prodak  pertama di informasi page  = ' + product_name1)
    try {
        var product_variant1_name_in_cart = await this.page.textContent(this.product_variant_name_in_cart+">> nth=0")
        console.log('nama prodak varian pertama = ' + product_variant1_name_in_cart)
      } catch (error) {
        console.log('GAPUNYA VARIAN');
      }
    var product_name2 = await this.page.textContent(this.product_name_in_cart+">> nth=1");
    console.log('nama prodak  kedua di informasi page  = ' + product_name2)
    try {
        var product_variant2_name_in_cart = await this.page.textContent(this.product_variant_name_in_cart+">> nth=1")
        console.log('nama prodak varian kedua = ' + product_variant2_name_in_cart)
      } catch (error) {
        console.log('GAPUNYA VARIAN');
      }
    
    var total_price_per_product_in_atc_product_1= await this.page.textContent(this.total_price_per_product_in_atc+">> nth=0");
    var total_price_per_product_in_atc_product_1_int = parseInt(total_price_per_product_in_atc_product_1.replace(/\D/g, ""));

    var total_price_per_product_in_atc_product_2= await this.page.textContent(this.total_price_per_product_in_atc+">> nth=1");
    var total_price_per_product_in_atc_product_2_int = parseInt(total_price_per_product_in_atc_product_2.replace(/\D/g, ""));

    var discount1_int = parseInt(DiscountPrice.discount1);
    var discount2_int = parseInt(DiscountPrice.discount2);

    var Subtotal_Harga_Produk = await this.page.textContent(this.Subtotal_Harga_Produk);
    var Subtotal_Harga_Produk_int = parseInt(Subtotal_Harga_Produk.replace(/\D/g, ""));

    var total_pembayaran = await this.page.textContent(this.total_pembayaran);
    var total_pembayaran_int = parseInt(total_pembayaran.replace(/\D/g, ""));

    var total_pembayaran_footer = await this.page.textContent(this.total_pembayaran_footer);
    var total_pembayaran_footer_int = parseInt(total_pembayaran_footer.replace(/\D/g, ""));

    var setup_price = (parseInt(DiscountPrice.discount1)+parseInt(DiscountPrice.discount2))
    
    var biaya_layanan =  await this.page.textContent(this.biaya_layanan);

    var ongkos_kirim =  await this.page.textContent(this.ongkos_kirim);

    expect(product_name2).toContain(ProductData.product_name1); 
    expect(product_name1).toContain(ProductData.product_name2); 

    try {
        expect(product_variant1_name_in_cart).toContain(ProductData.varian_product_name2); 
        console.log('nama prodak varian kedua = ' + ProductData.varian_product_name2)
      } catch (error) {
        console.log('GAPUNYA VARIAN');
      }
      

    expect(ongkos_kirim).toEqual('Diterima Di Tempat'); 

    expect(biaya_layanan).toEqual('Gratis!'); 

    expect(total_price_per_product_in_atc_product_1_int).toEqual(discount2_int); 
    expect(total_price_per_product_in_atc_product_2_int).toEqual(discount1_int); 

    expect(Subtotal_Harga_Produk_int).toEqual(total_pembayaran_int);
    expect(total_pembayaran_footer_int).toEqual(total_pembayaran_int);

    expect(setup_price).toEqual(total_pembayaran_int);

    console.log('Produk 1 : ' + product_name1 )
    console.log('Produk 2 : ' + product_name2 )
    console.log('Harga Produk 1 : ' + total_price_per_product_in_atc_product_1 )
    console.log('Harga Produk 2 : ' + total_price_per_product_in_atc_product_2 )
    console.log('total price asetup : ' + DiscountPrice.discount1 + ' dan ' + DiscountPrice.discount2)
    console.log('Subtotal Harga Produk : ' + Subtotal_Harga_Produk )
    console.log('ongkir : ' + ongkos_kirim )
    console.log('biaya layanan : ' + biaya_layanan )

}

async validateTitlePaymentPage() {
    // Validate title payment page
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_payment_order_header)).toHaveText('Pembayaran');
}

async validateSuccessOrderInfo() {
    // Validate success order info
    await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_checkout_recipient_name_field,{timeout:10000});
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_checkout_recipient_name_field)).toHaveText('Pesanan sudah diterima!');
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_payment_order_success_notification_description)).toHaveText('Harap tunggu untuk informasi pembayaran yang akan kami kirimkan melalui Whatsapp.');
}

async getOrderId(OrderId) {
    // Assert order id label
    await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_payment_order_id_value,{timeout:20000});
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_payment_order_id_label)).toHaveText('ID Pesanan');
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_payment_order_id_value)).toBeVisible();
    // Get order id
    OrderId.order_id = await this.page.textContent(this.promotion_melaka_catalog_buyer_payment_order_id_value);
}

async validateTotalPayment(catalog_data) {
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_payment_total_payment_value)).toHaveText(await catalog_data.total_payment);
}

async clickContactSellerWhatsappLink(){
    await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_payment_contact_seller_whatsapp_link);
    const [page2] = await Promise.all([
        this.page.waitForEvent('popup'),
        this.page.click(this.promotion_melaka_catalog_buyer_payment_contact_seller_whatsapp_link)
      ]);
    await expect(page2).toHaveURL(/.api.whatsapp.com/);
    await page2.close();
}

async clickContactCsWhatsappLink(){
    await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_payment_contact_cs_link);
    const [page3] = await Promise.all([
        this.page.waitForEvent('popup'),
        this.page.click(this.promotion_melaka_catalog_buyer_payment_contact_cs_link)
      ]);
    await expect(page3).toHaveURL('https://api.whatsapp.com/send/?phone=6287777760336&text&type=phone_number&app_absent=0');
    await page3.close();
}

async clickContactCsWhatsappLinkForpayNowDetail(){
    await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_payment_paynow_see_more_detail_link);
    const [page3] = await Promise.all([
        this.page.waitForEvent('popup'),
        this.page.click(this.promotion_melaka_catalog_buyer_payment_paynow_see_more_detail_link)
      ]);
    await expect(page3).toHaveURL('https://api.whatsapp.com/send/?phone=6287777760336&text=Saya+ingin+tahu+lebih+lanjut+mengenai+pembayaran+VA%2FBank+Transfer&type=phone_number&app_absent=0');
    await page3.close();
}

async clickContactCsWhatsappLinkForpaylaterDetail(){
    await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_payment_paylater_see_more_detail_link);
    const [page4] = await Promise.all([
        this.page.waitForEvent('popup'),
        this.page.click(this.promotion_melaka_catalog_buyer_payment_paylater_see_more_detail_link)
      ]);
    await expect(page4).toHaveURL('https://api.whatsapp.com/send/?phone=6287777760336&text=Saya+ingin+tahu+lebih+lanjut+mengenai+pembayaran+PayLater&type=phone_number&app_absent=0');
    await page4.close();
}

}
module.exports = {MelakaCatalogPromotionBuyerPaymentPage};
