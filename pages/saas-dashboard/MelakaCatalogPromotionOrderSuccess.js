const { expect } = require("@playwright/test");
const { x64 } = require("crypto-js");
const { HomePage } = require("./HomePage");


class MelakaCatalogPromotionOrderSuccess {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    this.home = new HomePage(this.page);

    // Locators

    this.order_id = '[data-testid="catalog-buyer-order-tracking__order-id__value__text"]'
    this.total_pembayaran = '[data-testid="catalog-buyer-order-tracking__total-payment__value__text"]'
    this.status_pembayaran = '[data-testid="catalog-buyer-order-tracking__payment-status__label"]'
    this.product_list_detail_pesanan = '[data-testid="catalog-buyer-order-tracking__products-name__text"]'
    this.product_price_list_detail_pesanan = '[data-testid="catalog-buyer-order-tracking__products-price__text"]'
    this.product_qtt_list_detail_pesanan = '[data-testid="catalog-buyer-order-tracking__products-qty__text"]'
    this.total_product = '[data-testid="catalog-buyer-order-tracking__total-product__text"]'
    
    this.catatan_pembeli = '[data-testid="catalog-buyer-order-tracking__notes__value__text"]'
}

async BuyerValidateOrderInSuccessPage(OrderData, ProductData, CustomerData){

    await this.page.waitForSelector(this.order_id,{timeout:30000});

    var order_id = await this.page.textContent(this.order_id);
    OrderData.Order_id = order_id 
    console.log('order id : ' + order_id)


    var total_pembayaran = await this.page.textContent(this.total_pembayaran);
    var total_pembayaran_int = parseInt(total_pembayaran.replace(/\D/g, ""));
    expect(total_pembayaran_int).toEqual(OrderData.total_price); 
    console.log('total pembayaran : ' + total_pembayaran)

    var status_pembayaran = await this.page.textContent(this.status_pembayaran);
    expect(status_pembayaran).toEqual('Sudah Dibayar');
    console.log('status pembayaran : ' + status_pembayaran)

    var catatan_pembeli = await this.page.textContent(this.catatan_pembeli);
    expect(catatan_pembeli).toEqual(CustomerData.informasi_pesanan);
    console.log('catatan pembeli  : ' + catatan_pembeli)

    var product_qtt_list_detail_pesanan1 = await this.page.textContent(this.product_price_list_detail_pesanan+">> nth=0");
    var product_qtt_list_detail_pesanan2 = await this.page.textContent(this.product_price_list_detail_pesanan+">> nth=0");
    const product_qtt_list_detail_pesanan1_char = product_qtt_list_detail_pesanan1.slice(-1); // Extract the last character
    const product_qtt_list_detail_pesanan2_char = product_qtt_list_detail_pesanan2.slice(-1); // Extract the last character
    console.log('qtt prodak 1 : ' + product_qtt_list_detail_pesanan1_char)
    console.log('qtt prodak 2 : ' + product_qtt_list_detail_pesanan2_char)

    expect(product_qtt_list_detail_pesanan1_char).toEqual(ProductData.quantity1);
    expect(product_qtt_list_detail_pesanan2_char).toEqual(ProductData.quantity2);

    var product_price_list_detail_pesanan1 = await this.page.textContent(this.product_price_list_detail_pesanan+">> nth=0");
    const product_price_list_detail_pesanan1_cal = product_price_list_detail_pesanan1.slice(0, -1);
    var product_price_list_detail_pesanan1_cal_int = parseInt(product_price_list_detail_pesanan1_cal.replace(/\D/g, ""));
    expect(product_price_list_detail_pesanan1_cal_int).toEqual(ProductData.base_price_product_1);
    console.log('harga prodak 1 : ' + product_price_list_detail_pesanan1_cal_int)

    var product_price_list_detail_pesanan2 = await this.page.textContent(this.product_price_list_detail_pesanan+">> nth=1");
    const product_price_list_detail_pesanan2_cal = product_price_list_detail_pesanan2.slice(0, -1);
    var product_price_list_detail_pesanan2_cal_int = parseInt(product_price_list_detail_pesanan2_cal.replace(/\D/g, ""));
    expect(product_price_list_detail_pesanan2_cal_int).toEqual(ProductData.base_price_product_2);
    console.log('harga prodak 2 : ' + product_price_list_detail_pesanan2_cal_int)


    var total_product = await this.page.textContent(this.total_product);
    var total_product_int = parseInt(total_product.replace(/\D/g, ""));
    var calculation_qtt = parseInt(product_qtt_list_detail_pesanan1_char) + parseInt(product_qtt_list_detail_pesanan2_char)
    expect(total_product_int).toEqual(calculation_qtt);
    console.log('total qttpembelian  prodak  : ' + total_product)

}

async selsValidateOrderUsingTransferInSuccessPage(OrderData,DiscountPrice, ProductData){

    await this.page.waitForSelector(this.order_id,{timeout:30000});

    var order_id = await this.page.textContent(this.order_id);
    OrderData.Order_id = order_id

    var setup_price = (parseInt(DiscountPrice.discount1)+parseInt(DiscountPrice.discount2))
    console.log('total price asetup : ' + setup_price )
    var total_pembayaran = await this.page.textContent(this.total_pembayaran);
    var total_pembayaran_int = parseInt(total_pembayaran.replace(/\D/g, ""));
    expect(total_pembayaran_int).toEqual(setup_price); 

    var status_pembayaran = await this.page.textContent(this.status_pembayaran);
    expect(status_pembayaran).toEqual('Menunggu Pembayaran');

    var product_price_list_detail_pesanan1 = await this.page.textContent(this.product_price_list_detail_pesanan+">> nth=0");
    const product_price_list_detail_pesanan1_cal = product_price_list_detail_pesanan1.slice(0, -1);
    var product_price_list_detail_pesanan1_cal_int = parseInt(product_price_list_detail_pesanan1_cal.replace(/\D/g, ""));

    var price1 = parseInt(DiscountPrice.discount2)
    expect(product_price_list_detail_pesanan1_cal_int).toEqual(price1);

    var product_price_list_detail_pesanan2 = await this.page.textContent(this.product_price_list_detail_pesanan+">> nth=1");
    const product_price_list_detail_pesanan2_cal = product_price_list_detail_pesanan2.slice(0, -1);
    var product_price_list_detail_pesanan2_cal_int = parseInt(product_price_list_detail_pesanan2_cal.replace(/\D/g, ""));
    
    var price2 = parseInt(DiscountPrice.discount1)
    expect(product_price_list_detail_pesanan2_cal_int).toEqual(price2);

    var product_qtt_list_detail_pesanan1 = await this.page.textContent(this.product_price_list_detail_pesanan+">> nth=0");
    var product_qtt_list_detail_pesanan2 = await this.page.textContent(this.product_price_list_detail_pesanan+">> nth=0");
    const product_qtt_list_detail_pesanan1_char = product_qtt_list_detail_pesanan1.slice(-1); // Extract the last character
    const product_qtt_list_detail_pesanan2_char = product_qtt_list_detail_pesanan2.slice(-1); // Extract the last character

    expect(product_qtt_list_detail_pesanan1_char).toEqual(ProductData.quantity1);
    expect(product_qtt_list_detail_pesanan2_char).toEqual(ProductData.quantity2);

    console.log('order id : ' + order_id)
    console.log('total pembayaran : ' + total_pembayaran)
    console.log('status pembayaran : ' + status_pembayaran)
    console.log('harga prodak 1 : ' + product_price_list_detail_pesanan1_cal_int)
    console.log('harga prodak 2 : ' + product_price_list_detail_pesanan2_cal_int)
    console.log('qtt prodak 1 : ' + product_qtt_list_detail_pesanan1_char)
    console.log('qtt prodak 2 : ' + product_qtt_list_detail_pesanan2_char)
}


async selsValidateOrderInSuccessPage(OrderData,DiscountPrice, ProductData){

    await this.page.waitForSelector(this.order_id,{timeout:30000});

    var order_id = await this.page.textContent(this.order_id);
    OrderData.Order_id = order_id

    var setup_price = (parseInt(DiscountPrice.discount1)+parseInt(DiscountPrice.discount2))
    console.log('total price asetup : ' + setup_price )
    var total_pembayaran = await this.page.textContent(this.total_pembayaran);
    var total_pembayaran_int = parseInt(total_pembayaran.replace(/\D/g, ""));
    expect(total_pembayaran_int).toEqual(setup_price); 

    var status_pembayaran = await this.page.textContent(this.status_pembayaran);
    expect(status_pembayaran).toEqual('Sudah Dibayar');

    var product_price_list_detail_pesanan1 = await this.page.textContent(this.product_price_list_detail_pesanan+">> nth=0");
    const product_price_list_detail_pesanan1_cal = product_price_list_detail_pesanan1.slice(0, -1);
    var product_price_list_detail_pesanan1_cal_int = parseInt(product_price_list_detail_pesanan1_cal.replace(/\D/g, ""));

    var price1 = parseInt(DiscountPrice.discount2)
    expect(product_price_list_detail_pesanan1_cal_int).toEqual(price1);

    var product_price_list_detail_pesanan2 = await this.page.textContent(this.product_price_list_detail_pesanan+">> nth=1");
    const product_price_list_detail_pesanan2_cal = product_price_list_detail_pesanan2.slice(0, -1);
    var product_price_list_detail_pesanan2_cal_int = parseInt(product_price_list_detail_pesanan2_cal.replace(/\D/g, ""));
    
    var price2 = parseInt(DiscountPrice.discount1)
    expect(product_price_list_detail_pesanan2_cal_int).toEqual(price2);

    var product_qtt_list_detail_pesanan1 = await this.page.textContent(this.product_price_list_detail_pesanan+">> nth=0");
    var product_qtt_list_detail_pesanan2 = await this.page.textContent(this.product_price_list_detail_pesanan+">> nth=0");
    const product_qtt_list_detail_pesanan1_char = product_qtt_list_detail_pesanan1.slice(-1); // Extract the last character
    const product_qtt_list_detail_pesanan2_char = product_qtt_list_detail_pesanan2.slice(-1); // Extract the last character

    expect(product_qtt_list_detail_pesanan1_char).toEqual(ProductData.quantity1);
    expect(product_qtt_list_detail_pesanan2_char).toEqual(ProductData.quantity2);

    console.log('order id : ' + order_id)
    console.log('total pembayaran : ' + total_pembayaran)
    console.log('status pembayaran : ' + status_pembayaran)
    console.log('harga prodak 1 : ' + product_price_list_detail_pesanan1_cal_int)
    console.log('harga prodak 2 : ' + product_price_list_detail_pesanan2_cal_int)
    console.log('qtt prodak 1 : ' + product_qtt_list_detail_pesanan1_char)
    console.log('qtt prodak 2 : ' + product_qtt_list_detail_pesanan2_char)
}

async selsGoToOrderList(OMS_url) {
    console.log('oms url = '+OMS_url.url)
    await this.page.goto(OMS_url.url, {timeout:60000});
    console.log(`Successfully open URL`);
    await this.home.checkNotificationReminder();

}


}
module.exports = {MelakaCatalogPromotionOrderSuccess};
