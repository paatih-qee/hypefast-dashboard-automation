const { expect } = require("@playwright/test");

class MelakaCatalogBuyerDeliveryInfoPage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    // Locators
    this.catalog_buyer_delivery_info_header = '[data-testid="catalog-melaka-promotion_buyer_checkout__text__header"]';
    this.catalog_buyer_step_delivery_info = '[data-testid="__confirmation-stepper__step-1"]'
    this.catalog_buyer_step_shipping = '[data-testid="__confirmation-stepper__step-2"]'
    this.catalog_buyer_delivery_info_active_step = '[data-testid="catalog-buyer-delivery-info__active-step__text"]';
    // recipients info
    this.catalog_buyer_delivery_info_recipient_name_field = '[data-testid="catalog-buyer-delivery-info__recipient-name__field"]';
    this.catalog_buyer_delivery_info_recipient_name_error= '[data-testid="catalog-buyer-delivery-info__recipient-name__error"]';
    this.catalog_buyer_delivery_info_recipient_phone_number_field = '[data-testid="catalog-buyer-delivery-info__recipient-phone-number__field"]';
    this.catalog_buyer_delivery_info_recipient_phone_number_error= '[data-testid="catalog-buyer-delivery-info__recipient-phone-number__error"]';
    this.catalog_buyer_delivery_info_recipient_email_field = '[data-testid="catalog-buyer-delivery-info__recipient-email__field"]';
    this.catalog_buyer_delivery_info_recipient_email_error= '[data-testid="catalog-buyer-delivery-info__recipient-email__error"]';
    // address info
    this.catalog_buyer_delivery_info_recipient_address_text_area = '[data-testid="catalog-buyer-delivery-info__recipient-address__text-area"]';
    this.catalog_buyer_delivery_info_recipient_address_error= '[data-testid="catalog-buyer-delivery-info__recipient-address__error"]';
    this.catalog_buyer_delivery_info_recipient_province_dropdown = '[data-testid="catalog-buyer-delivery-info__recipient-province__dropdown"]';
    this.catalog_buyer_delivery_info_search_province_field = '[data-testid="catalog-buyer-delivery-info__recipient-province__search__field"]';
    this.catalog_buyer_delivery_info_search_province_list_result_text = '[data-testid="catalog-buyer-delivery-info__recipient-province__result__text"]';
    this.catalog_buyer_delivery_info_recipient_city_dropdown = '[data-testid="catalog-buyer-delivery-info__recipient-city__dropdown"]';
    this.catalog_buyer_delivery_info_search_city_field = '[data-testid="catalog-buyer-delivery-info__recipient-city__search__field"]';
    this.catalog_buyer_delivery_info_search_city_list_result_text = '[data-testid="catalog-buyer-delivery-info__recipient-city__result__text"]';
    this.catalog_buyer_delivery_info_recipient_subdistric_dropdown = '[data-testid="catalog-buyer-delivery-info__recipient-subdistric__dropdown"]';
    this.catalog_buyer_delivery_info_search_subdistric_field = '[data-testid="catalog-buyer-delivery-info__recipient-subdistric__search__field"]';
    this.catalog_buyer_delivery_info_search_subdistric_list_result_text = '[data-testid="catalog-buyer-delivery-info__recipient-subdistric__result__text"]';
    this.catalog_buyer_delivery_info_recipient_zipcode_dropdown = '[data-testid="catalog-buyer-delivery-info__recipient-zipcode__dropdown"]';
    this.catalog_buyer_delivery_info_search_zipcode_field = '[data-testid="catalog-buyer-delivery-info__recipient-zipcode__search__field"]';
    this.catalog_buyer_delivery_info_search_zipcode_list_result_text = '[data-testid="catalog-buyer-delivery-info__recipient-zipcode__result__text"]';
    // order details info
    this.catalog_buyer_delivery_info_order_details_section_title = '[data-testid="catalog-buyer-delivery-info__order-details__section-title"]';
    this.catalog_buyer_delivery_info_list_product_name_text = '[data-testid="catalog-buyer-delivery-info__products-name__text"]';
    this.catalog_buyer_delivery_info_list_product_price_text = '[data-testid="catalog-buyer-delivery-info__products-price__text"]';
    this.catalog_buyer_delivery_info_list_product_quantity_text = '[data-testid="catalog-buyer-delivery-info__products-quantity__text"]';
    this.catalog_buyer_delivery_info_list_product_subtotal_text = '[data-testid="catalog-buyer-delivery-info__products-subtotal__text"]';
    this.catalog_buyer_delivery_info_see_more_products_link = '[data-testid="catalog-buyer-delivery-info__see-more-products__text-link"]';
    this.catalog_buyer_delivery_info_order_subtotal_text = '[data-testid="catalog-buyer-delivery-info__order-subtotal__text"]';
    this.catalog_buyer_delivery_info_order_shipping_fee_text = '[data-testid="catalog-buyer-delivery-info__order-shipping-fee__text]';
    this.catalog_buyer_delivery_info_order_discount_text = '[data-testid="catalog-buyer-delivery-info__order-discount__text]';
    this.catalog_buyer_delivery_info_order_service_fee_text = '[data-testid="catalog-buyer-delivery-info__order-service-fee__text]';
    this.catalog_buyer_delivery_info_order_total_payment_text = '[data-testid="catalog-buyer-delivery-info__order-total-payment__text"]';
    // button
    this.catalog_buyer_delivery_info_total_quantity_text= '[data-testid="__text__list-counter-total-product-selected"]';
    this.catalog_buyer_delivery_info_total_price_text= '[data-testid="__text__total-price"]';
    this.catalog_buyer_delivery_info_powered_by_melaka_text_image = '[data-testid="catalog-buyer-delivery-info__powered-by-melaka"]';
    this.catalog_buyer_delivery_info_continue_button = '[data-testid="__button__checkout"]';
    // salesperson
    this.catalog_buyer_salesperson_dropdown = '[data-testid="catalog-melaka-promotion_buyer_checkout__salesperson__dropdown"]';
    this.catalog_buyer_salesperson_searchbar = '[data-testid="catalog-melaka-promotion_buyer_checkout__salesperson__search_field"]';
    this.catalog_buyer_salesperson_list = '[data-testid="catalog-melaka-promotion_buyer_checkout__salesperson__list"]';
    this.catalog_buyer_salesperson_results = '[data-testid="catalog-melaka-promotion_buyer_checkout__salesperson__result"]';
    this.catalog_buyer_no_salesperson_no_list = '[data-testid="catalog-melaka-promotion_buyer_checkout__salesperson__no_list"]';
    // custom shipment radio
    this.catalog_buyer_manual_shipment = '[data-testid="catalog-melaka-promotion_buyer_checkout__shipment-type__manual"]';
    this.catalog_buyer_no_shipment = '[data-testid="catalog-melaka-promotion_buyer_checkout__shipment-type__no_shipment"]';
    // back icon
    this.catalog_buyer_back_icon = '[data-testid="catalog-melaka-promotion_buyer_checkout__button__back"]';
    this.service_fee = '[data-testid="TBA"]'

    this.title_page = '[data-testid="__confirmation-stepper__step-2"]'
    this.email_information = 'xpath=/html/body/div/div/div[2]/div[1]/div/div/div[3]/div[1]/div/div[1]/div/div[1]/p'
    this.address_data = 'xpath=/html/body/div/div/div[2]/div[1]/div/div/div[3]/div[1]/div/div[1]/div/div[3]/p'
    this.shipping_sicepat_reg = '[data-testid="catalog-buyer-shipping-info__REG-sicepat"]'
    this.shipping_sicepat_vip = '[data-testid="catalog-buyer-shipping-info__SiCepat Ekspres REGVIP"]'
    this.shipping_JnT_reg = '[data-testid="catalog-buyer-shipping-info__EZ-jnt"]'
    this.shipping_cost = '[data-testid="catalog-buyer-shipping-info__Rp 9.000"]'
    this.shipping_cost_in_detail_pesanan = '[data-testid="catalog-melaka-promotion_buyer_checkout__shipping_fee"]'
    this.shipping_NinjaExpressReguler = '[data-testid="catalog-buyer-shipping-info__standard-ninja"]'
    this.product_name_in_cart = '[data-testid="catalog-melaka-promotion_buyer_checkout__product_name"]'
    this.total_price_per_product_in_atc = '[data-testid="catalog-melaka-promotion_buyer_checkout__product_subtotal_item"]'
    this.Subtotal_Harga_Produk = '[data-testid="catalog-melaka-promotion_buyer_checkout__product_subtotal_order"]'
    this.TnC_button = '[data-testid="catalog-buyer-shipping-info__tnc"]'
    this.total_discount_and_promotion = 'xpath=/html/body/div/div/div[2]/div[1]/div/div/div[3]/div[2]/div[1]/div[3]/button/div/span[2]'
    this.discount_and_promotion_detail = 'xpath=/html/body/div/div/div[2]/div[1]/div/div/div[3]/div[2]/div[1]/div[3]/div[3]/div/div/span'
    this.total_pembayaran = '[data-testid="catalog-melaka-promotion_buyer_checkout__total_payment"]'

    this.Kurir_JnE_OKE = '[data-testid="catalog-buyer-shipping-info__oke-jne"]'
    this.JnE_OKE_fee = '[data-testid="catalog-buyer-shipping-info__JNEOKE-fee"]'
    this.sicepat_shipping_fee = '[data-testid="catalog-buyer-shipping-info__SiCepatReguler-fee"]'
    this.JnT_shippint_fee = '[data-testid="catalog-buyer-shipping-info__J&TExpressEZ-fee"]'
    this.ninja_cargo_service_fee = '[data-testid="catalog-buyer-shipping-info__NinjaExpressReguler-fee"]'
    this.Kurir_JNE_Reguler = '[data-testid="catalog-buyer-shipping-info__reg-jne"]'
    this.JNE_Reguler_fee = '[data-testid="catalog-buyer-shipping-info__JNEReguler-fee"]'

    this.promotion_amount = '.body-b3.text-he.whitespace-nowrap'

    this.discounted_shiping_fee_JNT_list = '[data-testid="catalog-buyer-shipping-info__J&TEZ-discounted-fee"]'
    this.discounted_shiping_fee_Ninja_list ='[data-testid="catalog-buyer-shipping-info__NinjaExpressReguler-discounted-fee"]'
    this.discounted_shiping_fee_JNE_list ='[data-testid="catalog-buyer-shipping-info__JNEOKE-discounted-fee"]'
    this.discounted_shipping_fee_JNE_Reg_list = '[data-testid="catalog-buyer-shipping-info__JNEReguler-discounted-fee"]'
    this.fee_calculation_after_discount = '[data-testid="catalog-melaka-promotion_buyer_checkout__shipping_discount"]'
    this.discounted_shiping_fee_list = 'xpath=/html/body/div/div/div[2]/div[1]/div/div/div[3]/div[1]/div/div[2]/div/div[1]/label/span[1]/span[2]/span[2]'
    this.promo_disc_selection_card = '[data-testid="voucher-and-promotion-selection-card"]'

    //b2b delivery fee
    this.ongkos_kirim_on_metode_pengiriman = '[data-testid="catalog-buyer-shipping-info__fee"]'
    this.edit_ongkos_kirim_button = '[data-testid="catalog-buyer-shipping-info__edit-button"]'
    this.nama_kurir_field = '[data-testid="catalog-buyer-shipping-info__courier-input"]'
    this.ongkos_kirim_field = '[data-testid="catalog-buyer-shipping-info__fee-input"]'
    this.simpan_ongkos_kirim_button = '[data-testid="catalog-buyer-shipping-info__save-button"]'
    this.kurir_info = '[data-testid="catalog-buyer-shipping-info__courier"]'
    this.ongkos_kirim_info = '[data-testid="catalog-buyer-shipping-info__fee"]'
}


async buyerChooseShipingCourier(OrderData)
{
    console.log("")
    console.log(" --------------- ada ada di step : buyerChooseShipingCourier -----------------")
    await this.page.waitForTimeout(2000); 
    console.log('anda memilih kurir = ', OrderData.courier)

    if(OrderData.courier == 'JNE OKE'){
        await this.page.click(this.Kurir_JnE_OKE)
        var JnE_OKE_fee =  await this.page.textContent(this.JnE_OKE_fee);
        console.log(' JNE_OKE_shipping_fee : ' + JnE_OKE_fee )
        var JnE_OKE_fee_value = JnE_OKE_fee.replace(/\D/g, "");
        OrderData.coureer_fee = JnE_OKE_fee_value

        await this.page.waitForSelector(this.discounted_shiping_fee_JNE_list,{timeout: 5000 });
        const discounted_shiping_fee_JNE_list = await this.page.locator(this.discounted_shiping_fee_JNE_list);
        if (await discounted_shiping_fee_JNE_list.isVisible()) {
            const discounted_shiping_fee_JNE_list =  await this.page.textContent(this.discounted_shiping_fee_JNE_list);
            console.log(' discounted_shiping_fee_JNE_list xxxx : ' + discounted_shiping_fee_JNE_list )
            if (discounted_shiping_fee_JNE_list === 'Gratis' ){
                OrderData.shiping_cost = '0'
                console.log("GRATIZZZ potongan harganya " , discounted_shiping_fee_JNE_list);
            }
            else {  
                var discounted_shiping_fee_JNE_list_int = parseInt(discounted_shiping_fee_JNE_list.replace(/\D/g, ""));
                OrderData.shiping_cost = discounted_shiping_fee_JNE_list_int
                console.log("potongan harga bukan 0, tapi = " , discounted_shiping_fee_JNE_list_int);
            }
        } 
        else {
            console.log("Element tidak ditemukan. ga ada diskon harga cuy");
        }
    }

    if(OrderData.courier=='SiCepat Ekspres REG'){
        await this.page.click(this.shipping_sicepat_reg)
        var sicepat_shipping_fee =  await this.page.textContent(this.sicepat_shipping_fee);
        console.log(' sicepat_shipping_fee : ' + sicepat_shipping_fee )
        var sicepat_shipping_fee_value = sicepat_shipping_fee.replace(/\D/g, "");
        OrderData.coureer_fee = sicepat_shipping_fee_value
    }
    if(OrderData.courier=='J&T Express EZ'){
        await this.page.click(this.shipping_JnT_reg)
        var JnT_shippint_fee =  await this.page.textContent(this.JnT_shippint_fee);
        console.log(' JnT_shipping_fee : ' + JnT_shippint_fee )
        var JnT_shippint_fee_value = JnT_shippint_fee.replace(/\D/g, "");
        OrderData.coureer_fee = JnT_shippint_fee_value
    }
    if(OrderData.courier=='Ninja Express Reguler'){
        await this.page.click(this.shipping_NinjaExpressReguler)
        var ninja_cargo_service_fee =  await this.page.textContent(this.ninja_cargo_service_fee);
        console.log(' shipping_NinjaExpressReguler_fee : ' + ninja_cargo_service_fee )
        var ninja_cargo_service_fee_value = ninja_cargo_service_fee.replace(/\D/g, "");
        OrderData.coureer_fee = ninja_cargo_service_fee_value

        await this.page.waitForSelector(this.discounted_shiping_fee_Ninja_list,{timeout: 5000 });
        const discounted_shiping_fee_Ninja_list = await this.page.locator(this.discounted_shiping_fee_Ninja_list);
        if (await discounted_shiping_fee_Ninja_list.isVisible()) {
            const discounted_shiping_fee_Ninja_list =  await this.page.textContent(this.discounted_shiping_fee_Ninja_list);
            console.log(' discounted_shiping_fee_Ninja_list xxxx : ' + discounted_shiping_fee_Ninja_list )
            if (discounted_shiping_fee_Ninja_list === 'Gratis' ){
                OrderData.shiping_cost = '0'
                console.log("GRATIZZZ potongan harganya " , discounted_shiping_fee_Ninja_list);
                console.log("GOrderData.shiping_cost " , OrderData.shiping_cost);

            }
            else {  
                var discounted_shiping_fee_Ninja_list_int = parseInt(discounted_shiping_fee_Ninja_list.replace(/\D/g, ""));
                OrderData.shiping_cost = discounted_shiping_fee_Ninja_list_int
                console.log("potongan harga bukan 0, tapi = " , discounted_shiping_fee_Ninja_list_int);
            }
        } 
        else {
            console.log("Element tidak ditemukan. ga ada diskon harga cuy");
        }

    }
    if(OrderData.courier == 'JNE Reguler'){
        await this.page.click(this.Kurir_JNE_Reguler)
        var JNE_Reguler_fee =  await this.page.textContent(this.JNE_Reguler_fee);
        console.log(' JNE_Reguler_shipping_fee : ' + JNE_Reguler_fee )
        var JNE_Reguler_fee_value = JNE_Reguler_fee.replace(/\D/g, "");
        OrderData.coureer_fee = JNE_Reguler_fee_value;

        await this.page.waitForSelector(this.discounted_shipping_fee_JNE_Reg_list,{timeout: 5000 });
        const discounted_shipping_fee_JNE_Reg_list = await this.page.locator(this.discounted_shipping_fee_JNE_Reg_list);
        if (await discounted_shipping_fee_JNE_Reg_list.isVisible()) {
            const discounted_shipping_fee_JNE_Reg_list =  await this.page.textContent(this.discounted_shipping_fee_JNE_Reg_list);
            console.log(' discounted_shipping_fee_JNE_Reg_list xxxx : ' + discounted_shipping_fee_JNE_Reg_list )
            if (discounted_shipping_fee_JNE_Reg_list === 'Gratis' ){
                OrderData.shiping_cost = '0'
                console.log("GRATIZZZ potongan harganya " , discounted_shipping_fee_JNE_Reg_list);
                console.log("OrderData.shiping_cost " , OrderData.shiping_cost);
            }
            else {  
                var discounted_shipping_fee_JNE_Reg_list_int = parseInt(discounted_shipping_fee_JNE_Reg_list.replace(/\D/g, ""));
                OrderData.shiping_cost = discounted_shipping_fee_JNE_Reg_list_int
                console.log("potongan harga bukan 0, tapi = " , discounted_shipping_fee_JNE_Reg_list_int);
            }
        } 
        else {
            console.log("Element tidak ditemukan. ga ada diskon harga cuy");
        }
    }
    else{
        console.log(' >>>>>>>>>. ga ada yang di pilih <<<<<<<<<<< ' )
    }

    await this.page.waitForTimeout(2000); 

    const fee_calculation_after_discount = await this.page.locator(this.fee_calculation_after_discount);
    if (await fee_calculation_after_discount.count() > 0) {

        if (OrderData.shiping_cost === '0'){
            const fee_calculation_after_discount = await this.page.textContent(this.fee_calculation_after_discount);
            expect(fee_calculation_after_discount).toEqual('Gratis');
        }

        else {
            const fee_calculation_after_discount = await this.page.textContent(this.fee_calculation_after_discount);
            var fee_calculation_after_discount_int = parseInt(fee_calculation_after_discount.replace(/\D/g, ""));
            expect(OrderData.shiping_cost).toEqual(fee_calculation_after_discount_int);
        }
    }

    else {  
        const shipping_cost_in_detail_pesanan = await this.page.textContent(this.shipping_cost_in_detail_pesanan);
        var shipping_cost_in_detail_pesanan_int = parseInt(shipping_cost_in_detail_pesanan.replace(/\D/g, ""));
        console.log("shipping_cost_in_detail_pesanan_int = " , shipping_cost_in_detail_pesanan_int);
        expect(OrderData.shiping_cost).toEqual(shipping_cost_in_detail_pesanan_int);
    }
    //OrderData.coureer_fee = OrderData.shiping_cost
}


async buyerValidateTotalPaymentIncludeShipingFee(OrderData){
    await this.page.waitForTimeout(1000); 

    console.log("")
    console.log(" --------------- ada ada di step : buyerValidateTotalPaymentIncludeShipingFee -----------------")

    var total_pembayaran =  await this.page.textContent(this.total_pembayaran);
    console.log(' total_pembayaran : ' + total_pembayaran )
    var total_pembayaran_int = parseInt(total_pembayaran.replace(/\D/g, ""));

    var totalPayment = OrderData.shiping_cost + OrderData.total_price
    console.log(' OrderData.total_price : ' + OrderData.total_price )
    console.log(' OrderData.coureer_fee : ' + OrderData.coureer_fee )
    console.log(' totalPayment : ' + totalPayment )

    const element = await this.page.$(this.promotion_amount)
    if (element) {
      var promotion_amount = await this.page.textContent(this.promotion_amount)
      var promotion_amount_int = parseInt(promotion_amount.replace(/\D/g, ""));
      console.log("promotion_amount_int = ", promotion_amount_int);
      var totalPayment = totalPayment - promotion_amount_int
    } else {
      console.log("Elemen tidak ditemukan.");
    }
  

    console.log('OrderData.VoucherCalculation = ', OrderData.VoucherCalculation)

    if(OrderData.VoucherCalculation === ''){
    console.log(' <<<< Ga pake voucher cuy >>>>')
    expect(total_pembayaran_int).toEqual(totalPayment);
    OrderData.paymenIncludeCoureerFee = totalPayment
    console.log(' OrderData.paymenIncludeCoureerFee = ', OrderData.paymenIncludeCoureerFee)

    }
    else{
        console.log(' <<<< nah pake voucher cuy >>>>')

        var calculate = totalPayment - OrderData.VoucherCalculation
        console.log('totalPayment', totalPayment)
        console.log('totalPayment', OrderData.VoucherCalculation)
        
        expect(total_pembayaran_int).toEqual(calculate);
        OrderData.paymenIncludeCoureerFee = calculate
        console.log(' OrderData.paymenIncludeCoureerFee = ', OrderData.paymenIncludeCoureerFee)
    }
}

async buyerClickPromotionDiscBtn(){
    await this.page.click(this.promo_disc_selection_card)
}

async buyerVlidateEmailinCheckoutPage(CustomerData){
    console.log("")
    console.log(" --------------- ada ada di step : buyerVlidateEmailinCheckoutPage -----------------")

    var email_information =  await this.page.textContent(this.email_information);
    console.log(' email_information : ' + email_information )
    expect(email_information).toEqual(CustomerData.email);
}

async buyerVlidateaddressSendinCheckoutPage(CustomerData){
    console.log("")
    console.log(" --------------- ada ada di step : buyerVlidateaddressSendinCheckoutPage -----------------")

    var address_data =  await this.page.textContent(this.address_data);
    console.log(' address_data : ' + address_data )
    expect(address_data).toEqual(CustomerData.addres);
}


async buyerValidateCustomerData(CustomerData){
    var title_page =  await this.page.textContent(this.title_page);
    console.log("")
    console.log('------------------ selamat anada ada di step selanjutnya : buyerValidateCustomerData --------------' )
    expect(title_page).toEqual('2Pengiriman');

    await this.page.waitForTimeout(1000);
    var email_information = await this.page.textContent(this.email_information);
    expect(email_information).toEqual(CustomerData.email); 

    var metode_pengiriman = await this.page.textContent(this.address_data);
    expect(metode_pengiriman).toEqual(CustomerData.addres);

    console.log('alamat : ' + metode_pengiriman )
}
async buyerChooseShipingMetode(){
    await this.page.click(this.shipping_sicepat_reg)
}
async buyerValidatePrice(OrderData){
    await this.page.waitForTimeout(1000); 

    var shipping_cost = await this.page.textContent(this.shipping_cost+">> nth=0");
    var shipping_cost_in_detail_pesanan = await this.page.textContent(this.shipping_cost_in_detail_pesanan);
    var shipping_cost_int = parseInt(shipping_cost.replace(/\D/g, ""));
    var shipping_cost_in_detail_pesanan_int = parseInt(shipping_cost_in_detail_pesanan.replace(/\D/g, ""));
    expect(shipping_cost_int).toEqual(shipping_cost_in_detail_pesanan_int);
    OrderData.shiping_cost = shipping_cost_int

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
    OrderData.promo_product2 = total_discount_and_promotion_int

    var discount_and_promotion_detail= await this.page.textContent(this.discount_and_promotion_detail);
    var discount_and_promotion_detail_int = parseInt(discount_and_promotion_detail.replace(/\D/g, ""));
    console.log('detail discount and promotion : ' + discount_and_promotion_detail_int )

    var total_pembayaran= await this.page.textContent(this.total_pembayaran);
    var total_pembayaran_int = parseInt(total_pembayaran.replace(/\D/g, ""));
    console.log('total pembayaran: ' + total_pembayaran_int )

    var calculation = Subtotal_Harga_Produk_int + shipping_cost_int - total_discount_and_promotion_int
    expect(calculation).toEqual(total_pembayaran_int);

}
async buyerClickTnC(){
    await this.page.waitForTimeout(2000); 
    await this.page.click(this.TnC_button)

}
async buyerClickLanjutkanButton(){
    console.log("")
    console.log(" --------------- ada ada di step : buyerClickLanjutkanButton -----------------")

    await this.page.waitForTimeout(2000); 
    await this.page.click(this.catalog_buyer_delivery_info_continue_button)
    await this.page.waitForTimeout(2000); 


}

async selsClickButtonKonfirmasiButton(){
    await this.page.click(this.lanjutkan_button)
}

async validateDefaultDeliveryInfoPageHeader(){
    await this.page.waitForSelector(this.catalog_buyer_delivery_info_header)
    await expect(this.page.locator(this.catalog_buyer_delivery_info_header)).toHaveText('Konfirmasi Pesanan');
    await expect(this.page.locator(this.catalog_buyer_step_delivery_info + ' span').nth(2)).toHaveText('Informasi Pesanan');
    await expect(this.page.locator(this.catalog_buyer_step_delivery_info + ' span').nth(1)).toHaveText('1');
    await expect(this.page.locator(this.catalog_buyer_step_delivery_info + ' span').nth(0)).toHaveAttribute('class', /bg-blue-B700/);
    await expect(this.page.locator(this.catalog_buyer_step_shipping + ' span').nth(2)).toHaveText('Pengiriman');
    await expect(this.page.locator(this.catalog_buyer_step_shipping + ' span').nth(1)).toHaveText('2');
    await expect(this.page.locator(this.catalog_buyer_step_shipping + ' span').nth(0)).toHaveAttribute('class', /bg-neutral-N700/)
    await expect(this.page.locator(this.catalog_buyer_delivery_info_continue_button)).toBeDisabled();
}

async validateRecipientNameInput(){
    await expect(this.page.getByLabel('Nama Lengkap*')).toBeVisible();
    await this.page.getByLabel('Nama Lengkap*').click();
    await this.page.getByLabel('Nama Lengkap*').fill('x');
    await this.page.getByLabel('Nama Lengkap*').click();
    await this.page.getByLabel('Nama Lengkap*').fill('');
    await expect(this.page.getByText('Wajib diisi.', { exact: true })).toBeVisible();
}

async validateRecipientPhoneNumberInput(){
    await expect(this.page.getByText('Pastikan nomor memiliki Whatsapp yang aktif.')).toBeVisible();
    await this.page.getByLabel('Nomor Handphone*').click();
    await this.page.getByLabel('Nomor Handphone*').fill('812');
    await expect(this.page.getByText('Harap isi dengan min. 10 karakter dan maks. 13 karakter.')).toBeVisible();
    await this.page.getByLabel('Nomor Handphone*').click();
    await this.page.getByLabel('Nomor Handphone*').fill('');
    await expect(this.page.getByText('Harap isi dengan min. 10 karakter dan maks. 13 karakter.')).toBeVisible();
    // await expect(this.page.locator('div').filter({ hasText: /^Wajib diisi\.$/ }).nth(1)).toBeVisible();
    await this.page.getByLabel('Nomor Handphone*').click();
    await this.page.getByLabel('Nomor Handphone*').fill('08123493993999');
    await expect(this.page.getByText('Harap isi dengan min. 10 karakter dan maks. 13 karakter.')).toBeVisible();
}

async validateRecipientEmailInput(){
    await this.page.getByLabel('Email*').click();
    await this.page.getByLabel('Email*').fill('email');
    await expect(this.page.getByText('Harap isi dengan format yang benar.')).toBeVisible();
    await this.page.getByLabel('Email*').click();
    await this.page.getByLabel('Email*').fill('');
    await expect(this.page.locator('div').filter({ hasText: /^Wajib diisi\.$/ }).nth(1)).toBeVisible();
    await this.page.getByLabel('Email*').click();
    await this.page.getByLabel('Email*').fill('catalog_buyer@emai.com');

}

async validateRecipientAddressInput(){
    await this.page.getByLabel('Alamat*').click();
    await this.page.getByLabel('Alamat*').fill('abcd');
    await expect(this.page.getByText('Harap isi dengan min. 5 karakter.')).toBeVisible();
    await this.page.getByLabel('Alamat*').click();
    await this.page.getByLabel('Alamat*').fill('');
    await expect(this.page.getByText('Wajib diisi.0/100')).toBeVisible();
    await this.page.getByLabel('Alamat*').click();
    await this.page.getByLabel('Alamat*').fill('dfghjkll');
    await expect(this.page.getByText('Wajib diisi.0/100')).not.toBeVisible();
    await expect(this.page.getByPlaceholder('Pilih provinsi terlebih dahulu')).toBeVisible();
    await this.page.getByLabel('Pilih Provinsi*').click();
    await this.page.getByTestId('undefined__search__field').click();
    await this.page.getByTestId('undefined__search__field').fill('X');
    await expect(this.page.locator('div').filter({ hasText: /^Tidak ada hasil\.Harap ubah pencarian\.$/ }).locator('svg')).toBeVisible();
    await expect(this.page.getByText('Tidak ada hasil.')).toBeVisible();
    await expect(this.page.getByText('Harap ubah pencarian.')).toBeVisible();
    await this.page.getByTestId('undefined__search__field').click();
    await this.page.getByTestId('undefined__search__field').fill('JAW');
    await this.page.getByRole('option', { name: 'JAWA BARAT' }).locator('span').nth(1).click();
    await this.page.getByLabel('Kota/Kabupaten*', { exact: true }).click();
    await this.page.getByTestId('undefined__search__field').click();
    await this.page.getByTestId('undefined__search__field').fill('x');
    await expect(this.page.locator('div').filter({ hasText: /^Tidak ada hasil\.Harap ubah pencarian\.$/ }).locator('svg')).toBeVisible();
    await expect(this.page.getByText('Tidak ada hasil.')).toBeVisible();
    await expect(this.page.getByText('Harap ubah pencarian.')).toBeVisible();
    await this.page.getByTestId('undefined__search__field').click();
    await this.page.getByTestId('undefined__search__field').fill('BEKASI');
    await this.page.getByRole('option', { name: 'KOTA BEKASI' }).locator('span').first().click();
    await this.page.getByLabel('Kode Pos*').click();
    await this.page.getByLabel('Kode Pos*').fill('1');
    await expect(this.page.getByText('Harap isi dengan 5 karakter.')).toBeVisible();
    await this.page.getByLabel('Kode Pos*').click();
    await this.page.getByLabel('Kode Pos*').fill('1235678');
    await expect(this.page.getByText('Harap isi dengan 5 karakter.')).toBeVisible();
    await this.page.getByLabel('Kode Pos*').click();
    await this.page.getByLabel('Kode Pos*').fill('');
    await expect(this.page.locator('div').filter({ hasText: /^Wajib diisi\.$/ }).nth(1)).toBeVisible();
}

async validateRecipientInfoSection(){
    await expect(this.page.getByRole('heading', { name: 'Detail Penerima' })).toHaveText('Detail Penerima')
    await expect(this.page.locator('div').filter({ hasText: /^Detail Penerima\*wajib diisi\.$/ }).locator('span')).toHaveText('*wajib diisi.')
}

async validateRecipientAddressSection(){
    await expect(this.page.getByRole('heading', { name: 'Detail Pengiriman' })).toHaveText('Detail Pengiriman')
    await expect(this.page.locator('div').filter({ hasText: /^Detail Pengiriman\*wajib diisi\.$/ }).locator('span')).toHaveText('*wajib diisi.')
}

async inputRecipientName(name){
    await expect(this.page.getByLabel('Nama Lengkap*')).toBeVisible();
    await this.page.getByLabel('Nama Lengkap*').click();
    await this.page.getByLabel('Nama Lengkap*').fill(name);
}

async inputRecipientPhoneNumber(phone){
    await expect(this.page.getByText('Pastikan nomor memiliki Whatsapp yang aktif.')).toBeVisible();
    await this.page.getByLabel('Nomor Handphone*').click();
    await this.page.getByLabel('Nomor Handphone*').fill(phone);
    await expect(this.page.getByText('Pastikan nomor memiliki Whatsapp yang aktif.')).toBeVisible();
}

async inputRecipientEmail(email){
    await this.page.getByLabel('Email*').click();
    await this.page.getByLabel('Email*').fill(email);
}

async inputRecipientAddress(address, province_query, city_query){
    await this.page.getByLabel('Alamat*').click();
    await this.page.getByLabel('Alamat*').fill(address.address);
    await expect(this.page.getByText('Wajib diisi.0/100')).not.toBeVisible();
    await expect(this.page.getByPlaceholder('Pilih provinsi terlebih dahulu')).toBeVisible();
    await this.page.getByLabel('Pilih Provinsi*').click();
    await this.page.waitForTimeout(1000);
    await this.page.getByTestId('undefined__search__field').click();
    await this.page.getByTestId('undefined__search__field').fill(province_query);
    await this.page.waitForTimeout(1000);
    await this.page.getByRole('option', { name: address.province }).locator('span').nth(1).click();
    await this.page.getByLabel('Kota/Kabupaten*', { exact: true }).click();
    await this.page.waitForTimeout(1000);
    await this.page.getByTestId('undefined__search__field').click();
    await this.page.getByTestId('undefined__search__field').fill(city_query);
    await this.page.waitForTimeout(1000);
    await this.page.getByRole('option', { name: address.city }).locator('span').first().click();
    await this.page.getByLabel('Kode Pos*').click();
    await this.page.getByLabel('Kode Pos*').fill(address.zipcode);
}

async inputValidDeliveryInfo(recipient,province_query, city_query){
    //await this.page.click(this.catalog_buyer_manual_shipment, { timeout: 10000 });
    await this.inputRecipientName(recipient.name);
    await this.inputRecipientPhoneNumber(recipient.phone);
    await this.inputRecipientEmail(recipient.email);
    await this.inputRecipientAddress(recipient.address, province_query, city_query);
}

async validateContinueButton(usability){
    if (usability==='Enabled'){
        await expect(this.page.locator(this.catalog_buyer_delivery_info_continue_button)).toBeEnabled();
    } else if (usability==='Disabled'){
        await expect(this.page.locator(this.catalog_buyer_delivery_info_continue_button)).toBeDisabled();
    } else {
        console.error('invalid input')
    }
}

async clickContinueButton(){
    await this.page.click(this.catalog_buyer_delivery_info_continue_button);
}

async validateProductListOrderDetails(shipment,total_payment,discount,...products){
    await expect(this.page.getByRole('heading', { name: 'Detail Pesanan' })).toBeVisible();
    // get product name in list
    let total_product = products.length
    let subtotal = 0
    let more_product = total_product - 3
    if (total_product > 3) {
        await this.page.getByRole('button', { name: `Lihat ${more_product} produk lainnya` }).click();
    }
    // verify products
    for (let x = 0; x < total_product; x++)  {
        let product_name = await products[x].product_name+' - '+products[x].product_variant
        //let product_name = products[x].product_variant
        let price = await products[x].product_price
        let price_qty = price.replace(/\s/g, '')+' x'+products[x].quantity
        let priceString = price.replace(/[^\d]/g, ''); // Remove non-numeric characters
        let priceInt = parseInt(priceString, 10); // Parse the string as an integer
        let subItemTotalInt = priceInt * parseInt(products[x].quantity)
        let subItemTotalString = `Rp ${subItemTotalInt.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
        // Assert data product
        console.log(product_name+' '+price_qty+' '+subItemTotalString)
        //await expect(this.page.getByText(product_name+price_qty+subItemTotalString)).toBeVisible();
        subtotal = subtotal + subItemTotalInt
    }
    let adminFeeInt = 0
    if (shipment === 'No Shipment'){
        await expect(this.page.getByText('Ongkos KirimDiterima Di Tempat')).toBeVisible();
        await expect(this.page.getByText('Pastikan barang segera diberikan kepada Pembeli')).toBeVisible();
    } else if (shipment === 'Manual Shipment'){
        await expect(this.page.getByText('Ongkos Kirim')).toBeVisible();
        await expect(this.page.locator('span.body-b3.text-he').nth(1)).toBeVisible();
    }else {
        await expect(this.page.getByText('Ongkos KirimDihitung di tahap selanjutnya')).toBeVisible()
        adminFeeInt = Math.round(subtotal * 0.0299)
    }

    let discountString = discount.replace(/[^\d]/g, ''); // Remove non-numeric characters
    let discountInt = parseInt(discountString, 10); // Parse the string as an integer
    let adminFeeString = `Rp ${adminFeeInt.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
    // let biayaLayananString = await this.page.locator(this.service_fee).textContent();
    // let biayaLayananInt = parseInt(biayaLayananString);
    let totalPayment = subtotal - discountInt + adminFeeInt // + biayaLayananInt
    let subtotalString = `Rp${subtotal.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
    let totalPaymentString = `Rp ${totalPayment.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
    // Assert details order
    await expect(this.page.getByText('Subtotal Harga Produk'+subtotalString)).toBeVisible()
    await expect(this.page.getByText('Biaya Admin'+adminFeeString)).toBeVisible()
    await expect(this.page.getByText('Biaya LayananGratis!')).toBeVisible()
    try {
        await expect(this.page.getByText('Total Pembayaran'+(totalPaymentString.replace(/\s/g, ''))).first()).toBeVisible()
    } catch (error) {
        await expect(this.page.getByText('Total Pembayaran'+totalPaymentString).first()).toBeVisible()
    }

    return total_payment = totalPaymentString
}

async validateProductListOrderDetailsManualWithShippingFee(shipment,total_payment,discount,shipping_fee,...products){
    await expect(this.page.getByRole('heading', { name: 'Detail Pesanan' })).toBeVisible();
    // get product name in list
    let total_product = products.length
    let subtotal = 0
    let more_product = total_product - 3
    if (total_product >= 3) {
        await this.page.getByRole('button', { name: `Lihat ${more_product} produk lainnya` }).click();
    }
    // verify products
    for (let x = 0; x < total_product; x++)  {
        let product_name = await products[x].product_name+' - '+products[x].product_variant
        let price = await products[x].product_price
        let price_qty = price.replace(/\s/g, '')+' x'+products[x].quantity
        let priceString = price.replace(/[^\d]/g, ''); // Remove non-numeric characters
        let priceInt = parseInt(priceString, 10); // Parse the string as an integer
        let subItemTotalInt = priceInt * parseInt(products[x].quantity)
        let subItemTotalString = `Rp ${subItemTotalInt.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
        // Assert data product
        console.log(product_name+price_qty+subItemTotalString)
        await expect(this.page.getByText(product_name+price_qty+subItemTotalString)).toBeVisible();
        subtotal = subtotal + subItemTotalInt
    }
    let adminFeeInt = 0
    if (shipment === 'No Shipment'){
        await expect(this.page.getByText('Ongkos KirimDiterima Di Tempat')).toBeVisible();
        await expect(this.page.getByText('Pastikan barang segera diberikan kepada Pembeli')).toBeVisible();
    } else if (shipment === 'Manual Shipment'){
        await expect(this.page.getByText('Ongkos Kirim')).toBeVisible();
        await expect(this.page.locator('span.body-b3.text-he').nth(1)).toBeVisible();
    }else {
        await expect(this.page.getByText('Ongkos KirimDihitung di tahap selanjutnya')).toBeVisible()
        adminFeeInt = Math.round(subtotal * 0.0299)
    }

    let discountString = discount.replace(/[^\d]/g, ''); // Remove non-numeric characters
    let discountInt = parseInt(discountString, 10); // Parse the string as an integer
    let shippingFeeString = shipping_fee.replace(/[^\d]/g, ''); // Remove non-numeric characters
    let shippingFeeInt = parseInt(shippingFeeString, 10); // Parse the string as an integer
    let adminFeeString = `Rp ${adminFeeInt.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
    let totalPayment = subtotal - discountInt + adminFeeInt + shippingFeeInt
    let subtotalString = `Rp${subtotal.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
    let totalPaymentString = `Rp ${totalPayment.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
    // Assert details order
    await expect(this.page.getByText('Subtotal Harga Produk'+subtotalString)).toBeVisible()
    await expect(this.page.getByText('Biaya Admin'+adminFeeString)).toBeVisible()
    await expect(this.page.getByText('Biaya LayananGratis!')).toBeVisible()
    await expect(this.page.getByText('Total Pembayaran'+totalPaymentString).first()).toBeVisible()
    return total_payment = totalPaymentString
}

async validateTotalProductAndPayment(total_payment,...products) {
    await this.page.waitForTimeout(900)
    let total_product = products.length
    let total_qty = 0
    // verify products
    for (let x = 0; x < total_product; x++)  {
        total_qty = total_qty + parseInt(products[x].quantity)
    }
    await expect(this.page.locator(this.catalog_buyer_delivery_info_total_quantity_text)).toHaveText(total_qty.toString());
    await expect(this.page.locator(this.catalog_buyer_delivery_info_total_price_text)).toHaveText(total_payment);
}

async inputSalesperson(salesperson) {
    // input salesperson
    await this.page.locator(this.catalog_buyer_salesperson_dropdown).click();
    await this.page.waitForSelector(this.catalog_buyer_salesperson_list);
    await this.page.locator(this.catalog_buyer_salesperson_searchbar).fill(salesperson);
    await this.page.waitForSelector(this.catalog_buyer_salesperson_results);
    await this.page.locator(this.catalog_buyer_salesperson_results).click();
    // expect placeholder is updated
}

async validateSalespersonList(){
    // salesperson
    await this.page.getByLabel('Nama Sales (Opsional)', { exact: true }).click();
    await expect(this.page.getByTestId('undefined__search__field')).toBeVisible();
    await this.page.waitForTimeout(1000);
}

async validateSalespersonNameList(options){
    // salesperson name list
    await this.page.waitForTimeout(1000);
    await this.validateSalespersonList()
    for (const option of options) {
        await expect(this.page.getByRole('option', { name: option }).locator('span').nth(1)).toBeVisible();
    }
}
async validateNoSalespersonList(){
    // input salesperson
    await this.page.locator(this.catalog_buyer_salesperson_dropdown).click();
    await this.page.waitForSelector(this.catalog_buyer_salesperson_no_list);
    // validate no list text
    await expect(this.page.locator(this.catalog_buyer_salesperson_no_list)).toHaveText('');
}

async validateCustomShipmentAvaliablity(shipping_method){
    // validate shipment availablity
    switch (shipping_method) {
        case 'Manual Shipment':
            await this.page.waitForSelector(this.catalog_buyer_manual_shipment);
            await expect(this.page.locator(this.catalog_buyer_manual_shipment)).toBeVisible();
            await expect(this.page.locator(this.catalog_buyer_manual_shipment)).toHaveText('');
            await expect(this.page.locator(this.catalog_buyer_no_shipment)).not.toBeVisible();
            await expect(this.page.locator(this.catalog_buyer_no_shipment)).not.toHaveText('');
            break;
        case 'No Shipment':
            await this.page.waitForSelector(this.catalog_buyer_no_shipment);
            await expect(this.page.locator(this.catalog_buyer_no_shipment)).toBeVisible();
            await expect(this.page.locator(this.catalog_buyer_no_shipment)).toHaveText('');
            await expect(this.page.locator(this.catalog_buyer_manual_shipment)).not.toBeVisible();
            await expect(this.page.locator(this.catalog_buyer_manual_shipment)).not.toHaveText('');
            break;
        case 'All Custom Shipment':
            await this.page.waitForSelector(this.catalog_buyer_manual_shipment);
            await expect(this.page.locator(this.catalog_buyer_manual_shipment)).toBeVisible();
            await expect(this.page.locator(this.catalog_buyer_manual_shipment)).toHaveText('');
            await expect(this.page.locator(this.catalog_buyer_no_shipment)).toBeVisible();
            await expect(this.page.locator(this.catalog_buyer_no_shipment)).toHaveText('');
            break;
        default:
            break;
    }
}

async selectShipment(shipping_method){
    switch (shipping_method) {
        case 'Manual Shipment':
            await this.page.waitForSelector(this.catalog_buyer_manual_shipment);
            await this.page.locator(this.catalog_buyer_manual_shipment).click()
            break;
        case 'No Shipment':
            await this.page.waitForSelector(this.catalog_buyer_no_shipment);
            await this.page.locator(this.catalog_buyer_no_shipment).click()
            break;
        default:
            break;
    }
}

async backToCatalogBuyerPage(){
    await this.page.click(this.catalog_buyer_back_icon);
}

async inputRecipientNotes(notes){
    await expect(this.page.getByText('0/220')).toBeVisible();
    await this.page.getByLabel('Catatan').click();
    await this.page.getByLabel('Catatan').fill(notes);
}

async validateNotesIsMax(){
    await expect(this.page.getByRole('220/220')).toBeVisible();
}
async validateNotesIsMax() {
    const note_max_char_exceed = 'Maximum char for notes is 220 Maximum char for notes is 220 Maximum char for notes is 220 Maximum char for notes is 220 Maximum char for notes is 220 Maximum char for notes is 220 Maximum char for note is 220 Maximum char for notes is 220'
    const note_max_char_expected = 'Maximum char for notes is 220 Maximum char for notes is 220 Maximum char for notes is 220 Maximum char for notes is 220 Maximum char for notes is 220 Maximum char for notes is 220 Maximum char for note is 220 Maximum cha'

    await this.page.getByLabel('Catatan', {timeout:20000}).click();
    await this.page.getByLabel('Catatan').fill(note_max_char_exceed);
    // Validate char max notes
    // const get_notes_value = await this.page.inputValue(this.page.getByLabel('Catatan'));
    const get_notes_value = await this.page.inputValue('//*[@name="notes"]');
    expect(get_notes_value).toBe(note_max_char_expected);
    await this.page.waitForTimeout(900)
    await this.page.getByLabel('Catatan').fill('');
}

async salesValidateOngkosKirim(OrderData){
    await this.page.waitForTimeout(1000); 
    console.log("")
    console.log(" --------------- ada ada di step : salesValidateOngkosKirim -----------------")

    const courierNameLocator = this.page.locator(this.kurir_info);
    const courierFeeLocator  = this.page.locator(this.ongkos_kirim_on_metode_pengiriman);
    const detailCourierFeeLocator = this.page.locator(this.shipping_cost_in_detail_pesanan);
    const detailFee = await detailCourierFeeLocator.textContent();
    const detailFeeValue = detailFee.replace(/\D/g, "");

    switch (OrderData.courier) {
        case "Pengiriman Manual":
            //Courier name
            await expect(courierNameLocator).toHaveText("Belum ada kurir");
            console.log("Belum ada kurir, karena nama kurir tidak diinputkan");

            //Courier fee
            if (!OrderData.coureer_fee || OrderData.coureer_fee === "") {
                await expect(courierFeeLocator).toHaveText('Rp0');
                OrderData.coureer_fee = "0";
                console.log("Ongkos kirim Rp " + OrderData.coureer_fee);
            } else {
                await expect(courierFeeLocator).toHaveText(OrderData.coureer_fee);
                console.log("Ongkos kirim sesuai input: " + courierFeeText);
            }

            expect(detailFeeValue).toBe(OrderData.coureer_fee);
            console.log("Detail pesanan ongkos kirim: " + detailFeeValue + " (sesuai)");
            break;

        case "Tanpa Pengiriman":
            //Courier name
            await expect(courierNameLocator).toBeHidden();

            //Courier fee
            await expect(courierFeeLocator).toBeHidden();

            console.log("Tanpa pengiriman / Diterima ditempat, nama kurir & ongkos kirim tidak ada");

            await expect(detailCourierFeeLocator).toHaveText("Diterima Di Tempat");
            console.log("Detail pesanan: Diterima ditempat.");
            break;

        default:
            //Courier modified
            //Courier name
            await expect(courierNameLocator).toHaveText(OrderData.courier);
            const courierName = await courierNameLocator.textContent();
            console.log("Nama kurir : " + courierName + ", sudah sesuai.");

            //Courier fee
            if (!OrderData.coureer_fee || OrderData.coureer_fee === "") {
                await expect(courierFeeLocator).toHaveText('0');
                OrderData.coureer_fee = '0';
                console.log("Ongkos kirim Rp 0");
            } else {
                const courierFee = await courierFeeLocator.textContent();
                const courierFeeText = courierFee.replace(/\D/g, "");
                expect(courierFeeText).toBe(OrderData.coureer_fee);
                console.log("Ongkos kirim : " + courierFeeText + ", sudah sesuai.");
            }

            expect(detailFeeValue).toBe(OrderData.coureer_fee);
            console.log("Detail pesanan ongkos kirim: " + detailFeeValue + ", sudah sesuai");
            break;
    }
}

async salesModifyOngkosKirim(OrderData){
    await this.page.waitForTimeout(1000); 
    console.log("")
    console.log("----------- anda ada di step : salesModifyOngkosKirim ------------")
    console.log("")

    await this.page.click(this.edit_ongkos_kirim_button)
    await this.page.waitForTimeout(500);
    await this.page.fill(this.nama_kurir_field, OrderData.courier);
    await this.page.fill(this.ongkos_kirim_field, OrderData.coureer_fee);
    await this.page.click(this.simpan_ongkos_kirim_button);
    await this.page.waitForTimeout(1000);

    OrderData.courier_modified = true;
}

}

module.exports = {MelakaCatalogBuyerDeliveryInfoPage};