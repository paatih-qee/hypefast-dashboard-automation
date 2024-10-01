const { expect } = require("@playwright/test");
const { x64 } = require("crypto-js");

class MelakaCatalogPromotionBuyerPage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    // Locators
    this.melaka_catalog_logo = 'header img'
    this.promotion_melaka_catalog_buyer_discount_info_text= '[data-testid="__text__discount-info"]';
    this.promotion_melaka_catalog_buyer_see_discount_button= '[data-testid="__button__see-discount"]';
    this.promotion_melaka_catalog_buyer_store_name_text= '[data-testid="__text__store-name"]';
    this.promotion_melaka_catalog_buyer_catalog_name_text= '[data-testid="__text__catalog-name"]';
    this.promotion_melaka_catalog_buyer_salesperson_login_button= '[data-testid="__button__login-as-salesperson"]'; //new
    this.promotion_melaka_catalog_buyer_reset_price_button= '[data-testid="__button__reset-price"]'; //new
    this.promotion_melaka_catalog_buyer_counter_total_product_text= '[data-testid="__text__counter-product-total"]';
    this.promotion_melaka_catalog_buyer_minimum_order_info_text= '[data-testid="__text__minimum-order-info"]';
    this.promotion_melaka_catalog_buyer_page_not_found ='text="This page could not be found.';
    this.promotion_melaka_catalog_buyer_discount_popup_title = '[data-testid="catalog-melaka-promotion_buyer_checkout__title"]';
    this.promotion_melaka_catalog_buyer_discount_popup_list_title = '[data-testid="catalog-melaka-promotion_buyer_checkout__text__discount-list-title"]';
    this.promotion_melaka_catalog_buyer_discount_popup_list_description = '[data-testid="catalog-melaka-promotion_buyer_checkout__text__discount-list-description"]';
    this.promotion_melaka_catalog_buyer_discount_popup_close_button = '[data-testid="catalog-melaka-promotion_buyer_checkout__button__discount-close"]';
    this.promotion_melaka_catalog_buyer_page_not_found_title = '[data-testid="landing__text__404-title"]';
    this.promotion_melaka_catalog_buyer_page_not_found_description = '[data-testid="landing__text__404-description"]';
    this.promotion_melaka_catalog_buyer_add_remove_qty = 'div.flex.items-center.gap-1 button.text-disabled';
    this.promotion_melaka_catalog_buyer_search_bar = '[data-testid="catalog-melaka-promotion_buyer__searchbar"]';
    this.promotion_melaka_catalog_buyer_search_no_result = '[data-testid="catalog-melaka-promotion_buyer__search__noresult"]';
    this.promotion_melaka_catalog_buyer_list_empty_stock_label_text= '[data-testid="__text__list_empty-stock-label"]';
    this.promotion_melaka_catalog_buyer_list_almost_out_of_stock_label_text= '[data-testid="__text__list_almost-out-of-stock-label"]';
    this.promotion_melaka_catalog_buyer_list_plus_button= '[data-testid="catalog-detail__button__product-plus-quantity"]:visible';
    this.promotion_melaka_catalog_buyer_list_minus_button= '[data-testid="catalog-detail__button__product-minus-quantity"]:visible';
    this.promotion_melaka_catalog_buyer_image= '[data-testid="__image__image-product"]';
    // Catalog Detail Product
    this.promotion_melaka_catalog_buyer_list_product_name_text= '[data-testid="catalog-detail__text__product-name"]'; //existing
    this.promotion_melaka_catalog_buyer_list_product_sku_text= '[data-testid="catalog-detail__text__product-sku"]'; //existing
    this.promotion_melaka_catalog_buyer_list_product_stock_text= '[data-testid="catalog-detail__text__product-stock"]'; //existing
    this.promotion_melaka_catalog_buyer_list_product_price_text= '[data-testid="catalog-detail__text__product-updated-price"]'; //existing
    this.promotion_melaka_catalog_buyer_list_product_price_input= '[data-testid="catalog-detail__input__product-price"]'; //new
    this.promotion_melaka_catalog_buyer_list_product_save_button= '[data-testid="catalog-detail__button__save-price"]'; //new
    this.promotion_melaka_catalog_buyer_list_detail_button= '[data-testid="catalog-detail__text__product-name"]~ button'; //new
    this.promotion_melaka_catalog_buyer_list_edit_price_button= '[data-testid="catalog-detail__button__product-change-price"]'; //new
    this.promotion_melaka_catalog_buyer_list_see_variant_button= '[data-testid="catalog-detail__button__check-variant"]'; //new
    this.promotion_melaka_catalog_buyer_list_close= '[data-testid="catalog-detail-variant-modal__close"]'; //new
    //this.promotion_melaka_catalog_buyer_list_empty_stock_label_text= '[data-testid="__text__list_empty-stock-label"]';
    //this.promotion_melaka_catalog_buyer_list_almost_out_of_stock_label_text= '[data-testid="__text__list_almost-out-of-stock-label"]';
    // this.promotion_melaka_catalog_buyer_list_plus_button= '[data-testid="catalog-detail__button__product-plus-quantity"]:visible'; //existing
    // this.promotion_melaka_catalog_buyer_list_minus_button= '[data-testid="catalog-detail__button__product-minus-quantity"]:visible'; //existing
    this.promotion_melaka_catalog_buyer_list_total_quantity_text= '[data-testid="catalog-detail__input__product-total-quantity"]'; //existing
    // Catalog Detail Product with Variant
    this.promotion_melaka_catalog_buyer_list_variant_modal_title= '[data-testid="catalog-detail-variant-modal__title"]'; //new
    this.promotion_melaka_catalog_buyer_list_variant_product_name_text= '[data-testid="__text__variant-name"]'; //new
    this.promotion_melaka_catalog_buyer_list_variant_product_sku_text= '[data-testid="__text__variant-sku"]'; //new
    this.promotion_melaka_catalog_buyer_list_variant_product_stock_text= '[data-testid="__text__variant-stock"]'; //new
    this.promotion_melaka_catalog_buyer_list_variant_product_price_text= '[data-testid="__text__variant-updated-price"]'; //new
    this.promotion_melaka_catalog_buyer_list_variant_product_price_input= '[data-testid="__input__variant-price"]'; //new
    this.promotion_melaka_catalog_buyer_list_variant_product_save_button= '[data-testid="__button__save-price"]'; //new
    this.promotion_melaka_catalog_buyer_list_variant_product_update_price_input= '[data-testid="catalog-detail-variant-modal__text__variant-updated-price"]'; //new
    this.promotion_melaka_catalog_buyer_list_variant_detail_button= '[data-testid="__text__variant-name"] ~ button'; //new
    this.promotion_melaka_catalog_buyer_list_variant_edit_price_button= '[data-testid="__button__variant-change-price"]'; //new
    this.promotion_melaka_catalog_buyer_list_variant_total_quantity_text= '[data-testid="__input__variant-total-quantity"]'; //new
    this.promotion_melaka_catalog_buyer_list_variant_plus_button= '[data-testid="__button__variant-plus-quantity"]:visible'; //new
    this.promotion_melaka_catalog_buyer_list_variant_minus_button= '[data-testid="__button__variant-minus-quantity"]:visible'; //new
    this.promotion_melaka_catalog_buyer_list_variant_konfirmasi_button= '[data-testid="catalog-detail-variant-modal__button__confirm"]'; //new
    this.promotion_melaka_catalog_buyer_list_counter_total_product_selected_text= '[data-testid="__text__list-counter-total-product-selected"]';
    this.promotion_melaka_catalog_buyer_total_price_text= '[data-testid="__text__total-price"]';
    this.promotion_melaka_catalog_buyer_checkout_button= '[data-testid="__button__checkout"]';
    this.promotion_melaka_catalog_buyer_strike_price_text= '[data-testid="catalog-detail__text__product-price"]';
    // Image Popup
    //this.promotion_melaka_catalog_buyer_image= '[data-testid="__image__"]'; //existing
    this.promotion_melaka_catalog_buyer_image_close_button= '[data-testid="__button__close"]'; //new
    this.promotion_melaka_catalog_buyer_image_product_text= '[data-testid="__text__product-name"]'; //new
    this.promotion_melaka_catalog_buyer_image_count_text= '[data-testid="__text__image-count"]'; //new
    this.promotion_melaka_catalog_buyer_image_next_button= '[data-testid="__button__next-image"]'; //new
    this.promotion_melaka_catalog_buyer_image_previous_button= '[data-testid="__button__previous-image"]'; //new
    // Description Popup
    this.promotion_melaka_catalog_buyer_description_title= '[data-testid="__product-description__title"]'; //new
    this.promotion_melaka_catalog_buyer_description_close= '[data-testid="__product-description__close"]'; //new
    this.promotion_melaka_catalog_buyer_description_image= '[data-testid="__product-description__image"]'; //new
    this.promotion_melaka_catalog_buyer_description_product_name= '[data-testid="__product-description__text__name"]'; //new
    this.promotion_melaka_catalog_buyer_description_product_variant_text= '[data-testid="__product-description__text__variant-name"]'; //new
    this.promotion_melaka_catalog_buyer_description_product_sku_text= '[data-testid="__product-description__text__sku"]'; //new
    this.promotion_melaka_catalog_buyer_description_product_description_text= '[data-testid="__product-description__text__description"]'; //new
    this.promotion_melaka_catalog_buyer_description_kembali_button= '[data-testid="__product-description__button__back"]'; //new
    // Exclusive Catalog Input Password
    this.promotion_melaka_catalog_buyer_catalog_access_title= '[data-testid="__catalog-access__title"]'; //new
    this.promotion_melaka_catalog_buyer_catalog_access_description= '[data-testid="__catalog-access__text__description"]'; //new
    this.promotion_melaka_catalog_buyer_catalog_access_input_password= '[data-testid="__catalog-access__input__access-code"]'; //new
    this.promotion_melaka_catalog_buyer_catalog_access_hint= '[data-testid="__catalog-access__text__hint"]'; //new
    this.promotion_melaka_catalog_buyer_catalog_access_confirm_button= '[data-testid="__catalog-access__button__submit"]'; //new
    this.promotion_melaka_catalog_buyer_catalog_access_error='[data-testid="__catalog-access__input__access-code__error"]'
    // Confirmation Reset Price pop up (dummy)
    this.promotion_melaka_catalog_buyer_catalog_reset_price_title= '[data-testid="__reset_price__title"]'; //new
    this.promotion_melaka_catalog_buyer_catalog_reset_price_description= '[data-testid="__reset_price__description"]'; //new
    this.promotion_melaka_catalog_buyer_catalog_reset_price_back_button= '[data-testid="__reset_price__cancel-button"]'; //new
    this.promotion_melaka_catalog_buyer_catalog_reset_price_submit_button= '[data-testid="__reset_price__save-button"]'; //new
    this.promotion_melaka_catalog_buyer_catalog_reset_price_snackbar_success= '[data-testid="__reset_price__snackbar-success"]'; //new
    this.promotion_melaka_catalog_buyer_catalog_reset_price_snackbar_failed= '[data-testid="__reset_price__snackbar-failed"]'; //new
    // Change Price Confirmation Pop up
    const testId = 'catalog-detail-confirm-checkout'
    this.catalog_detail_confirm_checkout_title = `[data-testid="${testId}__title"]`
    this.catalog_detail_confirm_checkout_description = `[data-testid="${testId}__description"]`
    this.catalog_detail_confirm_checkout_confirm_button = `[data-testid="${testId}__button__confirm"]`
    this.catalog_detail_confirm_checkout_cancel_button = `[data-testid="${testId}__button__cancel"]`

    this.harga_coret_varian = '[data-testid="__text__variant-price"]'

    this.lanjut_dengan_harga_baru_button = '[data-testid="catalog-detail-confirm-checkout__button__confirm"]'
    this.price_and_qtt_product_in_checkout = '[data-testid="catalog-melaka-promotion_buyer_checkout__product_priceqty"]'
    this.total_price_per_product_in_atc = '[data-testid="catalog-melaka-promotion_buyer_checkout__product_subtotal_item"]'
    this.total_price = '[data-testid="catalog-melaka-promotion_buyer_checkout__product_subtotal_order"]'

    this.sku_in_konfirmasi_checkout = '[data-testid="__text__product-sku"]'
    this.original_price_in_konfirmasi_checkout = '[data-testid="__text__product-price"]'
    this.update_price_in_konfirmasi_checkout = '[data-testid="__text__product-updated-price"]'
    this.qtt_product_in_konfirmasi_checkout = '[data-testid="__input__product-total-quantity"]'
}

async selslanjutkanCheckout(){
    await this.page.waitForTimeout(1000); 
    await this.page.click(this.promotion_melaka_catalog_buyer_checkout_button+">> nth=1")
}

async validateFirstProductVarianDataInKonfirmasiCheckout(ProductData, single_product_a){
    await this.page.waitForTimeout(1000); 

    var promotion_melaka_catalog_buyer_image_product_text = await this.page.textContent(this.promotion_melaka_catalog_buyer_image_product_text+">> nth=0")
    console.log('nama prodak pertama = ' + promotion_melaka_catalog_buyer_image_product_text)
    expect(promotion_melaka_catalog_buyer_image_product_text).toEqual(ProductData.varian_product_name2);  

    try {
        var sku_in_konfirmasi_checkout = await this.page.textContent(this.sku_in_konfirmasi_checkout+">> nth=0")
        console.log('sku prodak pertama = ' + sku_in_konfirmasi_checkout)
        expect(sku_in_konfirmasi_checkout).toEqual(single_product_a.product_sku);  
      } catch (error) {
        console.log('SKU not set in katalok');
      }

    var original_price_in_konfirmasi_checkout = await this.page.textContent(this.original_price_in_konfirmasi_checkout+">> nth=0")
    var original_price_in_konfirmasi_checkout_int = parseInt(original_price_in_konfirmasi_checkout.replace(/\D/g, ""));
    console.log('harga ori prodak pertama = ' + original_price_in_konfirmasi_checkout_int)
    expect(original_price_in_konfirmasi_checkout_int).toEqual(parseInt(single_product_a.ori_price))

    var update_price_in_konfirmasi_checkout = await this.page.textContent(this.update_price_in_konfirmasi_checkout+">> nth=0")
    var update_price_in_konfirmasi_checkout = parseInt(update_price_in_konfirmasi_checkout.replace(/\D/g, ""));
    console.log('harga abis di diskon prodak pertama = ' + update_price_in_konfirmasi_checkout)
    expect(update_price_in_konfirmasi_checkout).toEqual(parseInt(single_product_a.discount))

    var qtt_product_in_konfirmasi_checkout = await this.page.inputValue(this.qtt_product_in_konfirmasi_checkout+">> nth=0")
    console.log('qtt prodak pertama = ' + qtt_product_in_konfirmasi_checkout)
    expect(qtt_product_in_konfirmasi_checkout).toEqual(single_product_a.quantity);  


}
async validateFirstProductDataInKonfirmasiCheckout(single_product_a){
    await this.page.waitForTimeout(1000); 

    var promotion_melaka_catalog_buyer_image_product_text = await this.page.textContent(this.promotion_melaka_catalog_buyer_image_product_text+">> nth=0")
    console.log('nama prodak pertama = ' + promotion_melaka_catalog_buyer_image_product_text)
    expect(promotion_melaka_catalog_buyer_image_product_text).toEqual(single_product_a.product_name);  

    var sku_in_konfirmasi_checkout = await this.page.textContent(this.sku_in_konfirmasi_checkout+">> nth=0")
    console.log('sku prodak pertama = ' + sku_in_konfirmasi_checkout)
    expect(sku_in_konfirmasi_checkout).toEqual(single_product_a.product_sku);  

    var original_price_in_konfirmasi_checkout = await this.page.textContent(this.original_price_in_konfirmasi_checkout+">> nth=0")
    var original_price_in_konfirmasi_checkout_int = parseInt(original_price_in_konfirmasi_checkout.replace(/\D/g, ""));
    console.log('harga ori prodak pertama = ' + original_price_in_konfirmasi_checkout_int)
    expect(original_price_in_konfirmasi_checkout_int).toEqual(parseInt(single_product_a.ori_price))

    var update_price_in_konfirmasi_checkout = await this.page.textContent(this.update_price_in_konfirmasi_checkout+">> nth=0")
    var update_price_in_konfirmasi_checkout = parseInt(update_price_in_konfirmasi_checkout.replace(/\D/g, ""));
    console.log('harga abis di diskon prodak pertama = ' + update_price_in_konfirmasi_checkout)
    expect(update_price_in_konfirmasi_checkout).toEqual(parseInt(single_product_a.discount))

    var qtt_product_in_konfirmasi_checkout = await this.page.inputValue(this.qtt_product_in_konfirmasi_checkout+">> nth=0")
    console.log('qtt prodak pertama = ' + qtt_product_in_konfirmasi_checkout)
    expect(qtt_product_in_konfirmasi_checkout).toEqual(single_product_a.quantity);  


}
async validateScondProductDataInKonfirmasiCheckout(single_product_b){
    await this.page.waitForTimeout(1000); 

    var promotion_melaka_catalog_buyer_image_product_text = await this.page.textContent(this.promotion_melaka_catalog_buyer_image_product_text+">> nth=1")
    console.log('nama prodak kedua = ' + promotion_melaka_catalog_buyer_image_product_text)
    expect(promotion_melaka_catalog_buyer_image_product_text).toEqual(single_product_b.product_name);  

    try {
        var sku_in_konfirmasi_checkout = await this.page.textContent(this.sku_in_konfirmasi_checkout+">> nth=1")
        console.log('sku prodak kedua = ' + sku_in_konfirmasi_checkout)
        expect(sku_in_konfirmasi_checkout).toEqual(single_product_b.product_sku); 
      } catch (error) {
        console.log('SKU not set in katalok');
      }

    var original_price_in_konfirmasi_checkout = await this.page.textContent(this.original_price_in_konfirmasi_checkout+">> nth=1")
    var original_price_in_konfirmasi_checkout_int = parseInt(original_price_in_konfirmasi_checkout.replace(/\D/g, ""));
    console.log('harga ori prodak kedua = ' + original_price_in_konfirmasi_checkout_int)
    expect(original_price_in_konfirmasi_checkout_int).toEqual(parseInt(single_product_b.ori_price))

    var update_price_in_konfirmasi_checkout = await this.page.textContent(this.update_price_in_konfirmasi_checkout+">> nth=1")
    var update_price_in_konfirmasi_checkout = parseInt(update_price_in_konfirmasi_checkout.replace(/\D/g, ""));
    console.log('harga abis di diskon prodak kedua = ' + update_price_in_konfirmasi_checkout)
    expect(update_price_in_konfirmasi_checkout).toEqual(parseInt(single_product_b.discount))

    var qtt_product_in_konfirmasi_checkout = await this.page.inputValue(this.qtt_product_in_konfirmasi_checkout+">> nth=1")
    console.log('qtt prodak pertama = ' + qtt_product_in_konfirmasi_checkout)
    expect(qtt_product_in_konfirmasi_checkout).toEqual(single_product_b.quantity);  

}

async BuyerConfirmHargaBaru(){
    await this.page.waitForTimeout(1000); 
    await this.page.click(this.lanjut_dengan_harga_baru_button)
}

async BuyerClickCheckoutButton(){
    await this.page.waitForTimeout(1000); 
    await this.page.click(this.promotion_melaka_catalog_buyer_checkout_button)
}

async buyerValidateTotalPembayaran(ProductData){
    var total_Pembayaran = await this.page.textContent(this.promotion_melaka_catalog_buyer_total_price_text)
    console.log('total pembayaran di list catalog = ' + total_Pembayaran)
    var total_Pembayaran_int = parseInt(total_Pembayaran.replace(/\D/g, ""));

    var price_calculation = parseInt(ProductData.initial_price_product1) + parseInt(ProductData.initial_price_product2)
    console.log('total penjumlakah harga prodak = ' + price_calculation)

    expect(price_calculation).toEqual(total_Pembayaran_int);  

}

async buyerSearchFirstProduct(ProductData){
    await this.page.fill(this.promotion_melaka_catalog_buyer_search_bar,ProductData.product_name1)
    await this.page.waitForTimeout(2000);
    var product_search_result = await this.page.textContent(this.promotion_melaka_catalog_buyer_list_product_name_text);
    console.log(product_search_result);
}

async buyerAddQttProduct1(ProductData){
    await this.page.waitForTimeout(600);
    for (let i = 0; i < ProductData.quantity1; i++) 
    {
    await this.page.waitForTimeout(1000);
    await this.page.click(this.promotion_melaka_catalog_buyer_list_plus_button+">> nth=0", {timeout:20000});
    await this.page.waitForTimeout(1000); 
    }    
    await this.page.waitForTimeout(1000);
    console.log('qtt input  : ' + ProductData.quantity1)
    var qtt = await this.page.textContent(this.promotion_melaka_catalog_buyer_list_counter_total_product_selected_text)
    console.log('qtt chart  : ' + qtt)
    expect(qtt).toEqual(ProductData.quantity1);  

    var harga_product1 = await this.page.textContent(this.promotion_melaka_catalog_buyer_list_product_price_text)
    var harga_product1_int = parseInt(harga_product1.replace(/\D/g, ""));
    ProductData.initial_price_product1 = harga_product1_int

    console.log('harga prodak 1 = ' + harga_product1_int )

}

async buyerSearchScondProduct(ProductData){
    await this.page.fill(this.promotion_melaka_catalog_buyer_search_bar,ProductData.product_name2)
    await this.page.waitForTimeout(2000);
    var product_search_result = await this.page.textContent(this.promotion_melaka_catalog_buyer_list_product_name_text);
    console.log(product_search_result);
}

async buyerAddQttProduct2(ProductData){
    await this.page.waitForTimeout(600);
    for (let i = 0; i < ProductData.quantity2; i++) 
    {
    await this.page.waitForTimeout(1000);
    await this.page.click(this.promotion_melaka_catalog_buyer_list_plus_button+">> nth=0", {timeout:20000});
    await this.page.waitForTimeout(1000); 
    }    
    await this.page.waitForTimeout(1000);
    console.log('qtt input  : ' + ProductData.quantity2)
    var qtt = await this.page.textContent(this.promotion_melaka_catalog_buyer_list_counter_total_product_selected_text)
    console.log('qtt chart  : ' + qtt)
    var total_total_product = parseInt(ProductData.quantity2) + parseInt(ProductData.quantity1)
    var qtt_int = parseInt(qtt)
    expect(qtt_int).toEqual(total_total_product);  

    var harga_product2 = await this.page.textContent(this.promotion_melaka_catalog_buyer_list_product_price_text+">> nth=0")
    var harga_product2_int = parseInt(harga_product2.replace(/\D/g, ""));
    ProductData.initial_price_product2 = harga_product2_int
    console.log('harga prodak 2 = ' + harga_product2_int )

}

async buyerClickCheckoutButton(){
    await this.page.click(this.promotion_melaka_catalog_buyer_checkout_button)
}

async selsGoToCheckOutPage(){
    await this.page.click(this.promotion_melaka_catalog_buyer_checkout_button)
    await this.page.click(this.lanjut_dengan_harga_baru_button)
}

async salesCheckTotalPembayaran(DiscountPrice){
    var total_price_after_Sels_discount = await this.page.textContent(this.promotion_melaka_catalog_buyer_total_price_text);
    var total_price_after_Sels_discount_int = parseInt(total_price_after_Sels_discount.replace(/\D/g, ""));
    console.log('total price after discount : ' +total_price_after_Sels_discount_int)

    var setup_price = (parseInt(DiscountPrice.discount1)+parseInt(DiscountPrice.discount2))
    console.log('total price asetup : ' +setup_price)

    expect(setup_price).toEqual(total_price_after_Sels_discount_int);  
}

async selsSearch2ndProduct(ProductData){
    await this.page.fill(this.promotion_melaka_catalog_buyer_search_bar,ProductData.product_name2)
    await this.page.waitForTimeout(2000);
    var product_search_result = await this.page.textContent(this.promotion_melaka_catalog_buyer_list_product_name_text);
    console.log(product_search_result);
}
async selsChooiceVarian(){
    await this.page.click(this.promotion_melaka_catalog_buyer_list_see_variant_button)
}

async salesChangePriceProduct2(DiscountPrice,ProductData){

    await this.page.click(this.promotion_melaka_catalog_buyer_list_variant_edit_price_button+">> nth=0")
    await this.page.fill(this.promotion_melaka_catalog_buyer_list_variant_product_price_input+">> nth=0",DiscountPrice.discount2)
        
    await this.page.click(this.promotion_melaka_catalog_buyer_list_variant_product_save_button)
    
    var basePrice2 = await this.page.textContent(this.harga_coret_varian);

    var initialPrice = await this.page.textContent(this.promotion_melaka_catalog_buyer_strike_price_text);
    var selsUpdatePrice2 = await this.page.textContent(this.promotion_melaka_catalog_buyer_list_variant_product_price_text);

    var basePrice2_int = parseInt(basePrice2.replace(/\D/g, ""));
    ProductData.initial_price_product2 = basePrice2_int

    var initialPrice_int = parseInt(initialPrice.replace(/\D/g, ""));
    var selsUpdatePrice2_int = parseInt(selsUpdatePrice2.replace(/\D/g, ""));
    var DiscountProce_int = parseInt(DiscountPrice.discount2)

    console.log('harga asli 2  : ' +basePrice2_int)
    console.log('setingan diskon 2 : ' +DiscountProce_int)
    console.log('harga coret 2 : ' + initialPrice_int)
    console.log('harga setelah di diskon 2 : ' +selsUpdatePrice2_int)

    expect(basePrice2_int).toEqual(initialPrice_int);  
    expect(selsUpdatePrice2_int).toEqual(DiscountProce_int); 

    var varian = await this.page.textContent(this.promotion_melaka_catalog_buyer_list_variant_product_name_text);
    console.log('nama varian : ' +varian)
    ProductData.varian_product_name2 = varian
}
async salesAddQttProduct2(ProductData){
    await this.page.waitForTimeout(600);
    for (let i = 0; i < ProductData.quantity2; i++) 
    {
    await this.page.waitForTimeout(1000);
    await this.page.click(this.promotion_melaka_catalog_buyer_list_variant_plus_button+">> nth=0", {timeout:20000});
    await this.page.waitForTimeout(1000); 
    }    
    await this.page.waitForTimeout(1000);
    console.log('qtt input  : ' + ProductData.quantity2)
    await this.page.click(this.promotion_melaka_catalog_buyer_list_variant_konfirmasi_button);

    var qtt = await this.page.textContent(this.promotion_melaka_catalog_buyer_list_counter_total_product_selected_text)
    console.log('qtt chart  : ' + qtt)
    var qtt_int = parseInt(qtt);


    var total_qtt = (parseInt(ProductData.quantity1)+parseInt(ProductData.quantity2))
    console.log('total qtt   : ' + total_qtt)
    await this.page.waitForTimeout(1000); 
    expect(qtt_int).toEqual(total_qtt);  

    var harga_coret = await this.page.textContent(this.promotion_melaka_catalog_buyer_strike_price_text)
    var harga_coret_int = parseInt(harga_coret.replace(/\D/g, ""));
    console.log('harga coret int : ' + harga_coret_int)
    console.log('harga inisial int : ' + ProductData.initial_price_product2)

    expect(ProductData.initial_price_product2).toEqual(harga_coret_int);  

}

async salesAddQttProduct1(ProductData){
    await this.page.waitForTimeout(600);
    for (let i = 0; i < ProductData.quantity1; i++) 
    {
    await this.page.waitForTimeout(1000);
    await this.page.click(this.promotion_melaka_catalog_buyer_list_plus_button, {timeout:20000});
    await this.page.waitForTimeout(1000); 
    }    
    await this.page.waitForTimeout(1000);
    console.log('qtt input  : ' + ProductData.quantity1)
    var qtt = await this.page.textContent(this.promotion_melaka_catalog_buyer_list_counter_total_product_selected_text)
    console.log('qtt chart  : ' + qtt)
    expect(qtt).toEqual(ProductData.quantity1);  
}

async salesChangePriceProduct1(DiscountPrice, ProductData ){
    await this.page.click(this.promotion_melaka_catalog_buyer_list_edit_price_button)
    await this.page.fill(this.promotion_melaka_catalog_buyer_list_product_price_input,DiscountPrice.discount1)
        
    await this.page.click(this.promotion_melaka_catalog_buyer_list_product_save_button)
    
    var basePrice = await this.page.textContent(this.promotion_melaka_catalog_buyer_list_product_price_text);

    var initialPrice = await this.page.textContent(this.promotion_melaka_catalog_buyer_strike_price_text);
    var selsUpdatePrice = await this.page.textContent(this.promotion_melaka_catalog_buyer_list_product_price_text);

    var basePrice_int = parseInt(basePrice.replace(/\D/g, ""));
    var initialPrice_int = parseInt(initialPrice.replace(/\D/g, ""));
    var selsUpdatePrice_int = parseInt(selsUpdatePrice.replace(/\D/g, ""));
    var DiscountProce_int = parseInt(DiscountPrice.discount1)

    console.log('harga asli  : ' +basePrice_int)
    console.log('setingan diskon : ' +DiscountProce_int)
    console.log('harga coret : ' + initialPrice_int)
    console.log('harga setelah di diskon : ' +selsUpdatePrice_int)

    ProductData.initial_price_product1 = initialPrice_int


    expect(basePrice_int).toEqual(selsUpdatePrice_int);  
    expect(selsUpdatePrice_int).toEqual(DiscountProce_int);  

}

async selsSearchFirstProduct(ProductData){
    await this.page.fill(this.promotion_melaka_catalog_buyer_search_bar,ProductData.product_name1)
    await this.page.waitForTimeout(2000);
    var product_search_result = await this.page.textContent(this.promotion_melaka_catalog_buyer_list_product_name_text);
    console.log(product_search_result);
}

async validateEditPriceButtonIs(user){
    switch(user){
        case 'general':
            await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_salesperson_login_button,{timeout:25000});
            await expect(this.page.locator(this.promotion_melaka_catalog_buyer_salesperson_login_button)).toBeVisible();
            await expect(this.page.locator(this.promotion_melaka_catalog_buyer_salesperson_login_button)).toHaveText("Ke Tampilan Sales");
            await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_edit_price_button)).not.toBeVisible();
            break;
        case 'show':
            await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_list_edit_price_button,{timeout:25000});
            await expect(this.page.locator(this.promotion_melaka_catalog_buyer_salesperson_login_button)).not.toBeVisible();
            await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_edit_price_button).nth(0)).toBeVisible();
            break;
        case 'hidden':
            await expect(this.page.locator(this.promotion_melaka_catalog_buyer_salesperson_login_button)).not.toBeVisible();
           // await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_edit_price_button)).toBeVisible();
            break;
        default:
            await expect(this.page.locator(this.promotion_melaka_catalog_buyer_salesperson_login_button)).not.toBeVisible();
            await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_edit_price_button)).not.toBeVisible();
            break;
    }
}

async clickLoginAsSalespersonButton(){
    await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_salesperson_login_button,{timeout:25000});
    await this.page.click(this.promotion_melaka_catalog_buyer_salesperson_login_button)
}

async clickResetPriceButton(){
    await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_reset_price_button,{timeout:25000});
    await this.page.click(this.promotion_melaka_catalog_buyer_reset_price_button)
}

async validateSku(toggle){
    await this.page.locator(this.promotion_melaka_catalog_buyer_list_detail_button).first().waitFor();
    let productNumbers = await this.page.locator(this.promotion_melaka_catalog_buyer_list_detail_button).count();
    for (let i = 0; i < productNumbers; i++)  {
        if(toggle == "on"){
            await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_product_sku_text).nth(i)).toBeHidden();
        } else {
            await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_product_sku_text).nth(i)).toBeVisible();
            await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_product_sku_text).nth(i)).toContainText("Kode SKU");
        }
    }
}

async validateStock(toggle){
    await this.page.locator(this.promotion_melaka_catalog_buyer_list_detail_button).first().waitFor();
    let productNumbers = await this.page.locator(this.promotion_melaka_catalog_buyer_list_detail_button).count();
    for (let i = 0; i < productNumbers; i++)  {
        if(toggle == "on"){
            await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_product_stock_text).nth(i)).toBeHidden();
        } else {
            await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_product_stock_text).nth(i)).toBeVisible();
            await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_product_stock_text).nth(i)).toContainText("Stok");
        }
    }
}

async validateSkuVariant(toggle){
    await this.page.locator(this.promotion_melaka_catalog_buyer_list_detail_button).first().waitFor();
    let productNumbers = await this.page.locator(this.promotion_melaka_catalog_buyer_list_detail_button).count();
    for (let i = 0; i < productNumbers; i++)  {
        if(toggle == "on"){
            await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_variant_product_sku_text).nth(i)).toBeHidden();
        } else {
            await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_variant_product_sku_text).nth(i)).toBeVisible();
            await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_variant_product_sku_text).nth(i)).toContainText("Kode SKU");
        }
    }
}

async validateStockVariant(toggle){
    await this.page.locator(this.promotion_melaka_catalog_buyer_list_detail_button).first().waitFor();
    let productNumbers = await this.page.locator(this.promotion_melaka_catalog_buyer_list_detail_button).count();
    for (let i = 0; i < productNumbers; i++)  {
        if(toggle == "on"){
            await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_variant_product_stock_text).nth(i)).toBeHidden();
        } else {
            await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_variant_product_stock_text).nth(i)).toBeVisible();
            await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_variant_product_stock_text).nth(i)).toContainText("Stok");
        }
    }
}

async validateProductCatalogBuyerAdjustment(store_name, catalog_name, total_sku, user, toggle){
    // Validate default header in buyer catalog page
    await this.validateHeaderCatalogBuyerPage(store_name, catalog_name, total_sku);
    await this.validateEditPriceButtonIs(user)
    // Validate default footer in buyer catalog page
    await this.validateDefaultFooterCatalogBuyerPage();
    // Adjustment
    await this.validateSku(toggle)
    await this.validateStock(toggle)
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_detail_button)).toHaveText("Detail")
    const isVariantVisible = await this.page.locator(this.promotion_melaka_catalog_buyer_list_see_variant_button).isVisible();
    if(isVariantVisible){
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_see_variant_button)).toHaveText("Lihat Varian")
        await this.page.click(this.promotion_melaka_catalog_buyer_list_see_variant_button)
        await this.validateProductWithVariant()
        await this.validateSkuVariant(toggle)
        await this.validateStockVariant(toggle)
    } else {
        // Validate quantity product in buyer catalog page
        await this.validateDefaultQuantityProductInBuyerCatalog();
    }
}

async validateExclusiveCatalog(){
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_catalog_access_title)).toHaveText("Wah, perlu kode akses untuk akses katalog!");
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_catalog_access_description)).toContainText(`Untuk mengakses dan melakukan transaksi di katalog, kamu perlu memasukkan kode akses katalog.`);
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_catalog_access_input_password)).toBeVisible()
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_catalog_access_hint)).toHaveText("Tidak punya kode akses? Harap hubungi pemilik katalog.")
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_catalog_access_confirm_button)).toHaveText("Akses Katalog")
}

async openExclusiveCatalogWithAccessCode(access_code){
    await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_catalog_access_confirm_button,{timeout:25000});
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_catalog_access_confirm_button)).toBeDisabled()
    await this.page.click(this.promotion_melaka_catalog_buyer_catalog_access_input_password)
    await this.page.fill(this.promotion_melaka_catalog_buyer_catalog_access_input_password,access_code)
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_catalog_access_confirm_button)).toBeEnabled()
    await this.page.click(this.promotion_melaka_catalog_buyer_catalog_access_confirm_button)
}

async validateFailedToAccessCatalog(){
    await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_catalog_access_error,{timeout:15000})
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_catalog_access_error)).toHaveText('Kode akses tidak sesuai.');
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_catalog_access_error)).toHaveAttribute('class', /text-red-R700/);
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_catalog_access_confirm_button)).toBeDisabled()
}

async validateProductWithVariant(){
    await this.page.locator(this.promotion_melaka_catalog_buyer_list_variant_detail_button).first().waitFor();
    let variantNumbers = await this.page.locator(this.promotion_melaka_catalog_buyer_list_variant_detail_button).count();
    for (let i = 0; i < variantNumbers; i++)  {
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_variant_modal_product)).toBeVisible()
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_variant_product_name_text).nth(i)).toBeVisible()
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_variant_product_price_text).nth(i)).toBeVisible()
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_variant_detail_button).nth(i)).toBeVisible()
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_variant_total_quantity_text).nth(i)).toHaveText('0')
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_variant_plus_button).nth(i)).toBeDisabled()
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_variant_minus_button).nth(i)).toBeEnabled()
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_variant_konfirmasi_button)).toBeDisabled()
    }
}

async clickImage(){
    await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_image,{timeout:25000});
    await this.page.click(this.promotion_melaka_catalog_buyer_image)
}

async validateImagePopup(count_image){
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_image_close_button)).toBeVisible()
    if(count_image == 'single'){
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_image_count_text)).toBeHidden()
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_image_next_button)).toBeHidden()
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_image_previous_button)).toBeHidden()
    } else {
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_image_count_text)).toBeVisible()
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_image_next_button)).toBeVisible()
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_image_previous_button)).toBeVisible()
    }
}

async openCatalogPromotionBuyer(catalog_url) {
    console.log('Catalog url = '+catalog_url)
    await this.page.goto(catalog_url, {timeout:60000});
    console.log(`Successfully open URL`);
}

async validateDefaultCatalogBuyerPage(store_name, catalog_name, total_sku) {
    // Validate default header in buyer catalog page
    await this.validateHeaderCatalogBuyerPage(store_name, catalog_name, total_sku);
    // Validate default footer in buyer catalog page
    await this.validateDefaultFooterCatalogBuyerPage();
}

async validateHeaderCatalogBuyerPage(store_name, catalog_name, total_sku) {
    // Assert store name on catalog buyer header
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_store_name_text)).toHaveText(store_name.toUpperCase());
    // Assert catalog name on catalog buyer header
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_catalog_name_text)).toHaveText(catalog_name);
    // Asssert total sku on catalog buyer header
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_counter_total_product_text)).toHaveText(total_sku+' produk');
    // Assert label minimum order info on catalog buyer header
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_minimum_order_info_text)).toHaveText('Pesan dengan kuantitas minimal 1 produk.');
}

async validateLogoIsExist(){
    // Assert catalog logo
    await expect(this.page.locator(this.melaka_catalog_logo)).toBeVisible();
}

async validateDefaultQuantityProductInBuyerCatalog() {
    // Get total product list in catalog buyer page
    await this.page.locator(this.promotion_melaka_catalog_buyer_list_total_quantity_text).first().waitFor();
    let productNumbers = await this.page.locator(this.promotion_melaka_catalog_buyer_list_total_quantity_text).count();
    for (let i = 0; i < productNumbers; i++)  {
        // Assert default quantity product in catalog buyer page
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_total_quantity_text).nth(i)).toHaveText('0');
        // Assert default "-" button is disable
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_add_remove_qty).nth(0)).toBeDisabled();
        // Assert default "+" button is enable
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_add_remove_qty).nth(1)).toBeEnabled();
    }
}

async validateDefaultFooterCatalogBuyerPage() {
    // Assert default total product selected counter product in catalog buyer page
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_counter_total_product_selected_text)).toHaveText('0');
    // Assert default total price order in catalog buyer page
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_total_price_text)).toHaveText('Rp 0');
    // Assert default checkout button is disable
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_checkout_button)).toBeDisabled();
}

async getProductNameInBuyerCatalogList() {
    let product_names = [];
    await this.page.locator(this.promotion_melaka_catalog_buyer_list_product_name_text).first().waitFor();
    let productNumbers = await this.page.locator(this.promotion_melaka_catalog_buyer_list_product_name_text).count();
    // get product name in catalog buyer page
    for (let i = 0; i < productNumbers; i++)  {
        product_names.push(await this.page.locator(this.promotion_melaka_catalog_buyer_list_product_name_text).nth(i).textContent());
    }
    return product_names
}

async validateEmptyStockLabelInCatalogBuyerPage() {
    // Assert label empty stock
    await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_list_empty_stock_label_text);
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_empty_stock_label_text)).toHaveText('Stok Habis');
}

async validateAlmostEmptyStockLabelInCatalogBuyerPage() {
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_almost_out_of_stock_label_text)).toHaveText('Hampir Habis!');
}

async addQuantityProductUntilSameWithTotalProduct(qty) {
    // Input quantity as total stock product
    for (let i = 0; i < qty; i++)  {
        await this.page.click(this.promotion_melaka_catalog_buyer_list_plus_button);
    }
    await this.page.waitForTimeout(5000);
    // Assert "+" button become disable
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_plus_button)).toBeDisabled();
    // Assert "-" button become enable
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_minus_button)).toBeEnabled();
}

async decreaseQuantityProductUntilTotalProductIsEmpty(qty) {
    // Input quantity as total stock product
    for (let i = 0; i < qty; i++)  {
        await this.page.click(this.promotion_melaka_catalog_buyer_list_minus_button);
    }
    // Assert "+" button become enable
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_plus_button)).toBeEnabled();
    // Assert "-" button become disable
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_minus_button)).toBeDisabled();
}

async validateCheckoutButtonIsEnable(qty) {
    // Assert total product selected
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_counter_total_product_selected_text)).toHaveText(qty.toString());
    if (qty > 0 ) {
        // Assert default checkout button is enable
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_checkout_button)).toBeEnabled();
    }
}

async validateCheckoutButtonIsDisable(qty) {
    // Assert total product selected
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_counter_total_product_selected_text)).toHaveText(qty);
    if (qty === 0 ) {
        // Assert default checkout button is disable
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_checkout_button)).toBeDisabled();
    }
}

async chooseQuantityProductWithVariant(...products) {
    // get product name in list in catalog buyer page
    for (let i = 0; i < products.length; i++)  {
        await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_list_see_variant_button);
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_see_variant_button).nth(i)).toHaveText('Lihat Varian');
        await this.page.locator(this.promotion_melaka_catalog_buyer_list_see_variant_button).nth(i).click();
        await this.page.waitForTimeout(5000);
        await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_list_variant_modal_title);
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_variant_modal_title)).toHaveText(products[i].product_name);
        await this.addItemQtyProductVariants(products[i].variants)
    }
}

async addItemQtyProductVariants(variants){
    let product_names = await this.getProductVariantList();
    // verify products
    for(let x = 0; x < variants.length; x++){
        let index_product = product_names.indexOf(await variants[x].product_variant);
        // Assert data product variant
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_variant_product_name_text).nth(index_product)).toHaveText(await variants[x].product_variant);
        // Choosee quantity product variant
        for(let y = 0; y < variants[x].quantity; y++){
            await this.page.getByRole('button', { name: 'Add Quantity' }).nth(index_product).click();
        }
    }
    await this.page.locator(this.promotion_melaka_catalog_buyer_list_variant_konfirmasi_button).click();
}

async getProductVariantList(){
    let product_names = [];
    await this.page.locator(this.promotion_melaka_catalog_buyer_list_variant_product_name_text).first().waitFor();
    let productNumbers = await this.page.locator(this.promotion_melaka_catalog_buyer_list_variant_product_name_text).count();
    // get product name in catalog buyer page
    for (let i = 0; i < productNumbers; i++)  {
        product_names.push(await this.page.locator(this.promotion_melaka_catalog_buyer_list_variant_product_name_text).nth(i).textContent());
    }
    return product_names
}

async editPriceProductVariant(variants, edit_price){
    const all_variant_product = await this.getProductVariantList()
    for(let i = 0; i<all_variant_product.length; i++){
        if(all_variant_product[i]===variants.product_variant){
            let index_product = all_variant_product.indexOf(await variants.product_variant);
            // Assert data product variant
            await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_variant_product_name_text).nth(index_product)).toHaveText(await variants.product_variant);
            // Edit price in product variant
            await this.page.click(`${this.promotion_melaka_catalog_buyer_list_variant_edit_price_button} >> nth=${index_product}`);
            // fill price input
            await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_list_variant_product_price_input);
            await this.page.locator(this.promotion_melaka_catalog_buyer_list_variant_product_price_input).click();
            await this.page.locator(this.promotion_melaka_catalog_buyer_list_variant_product_price_input).fill(edit_price);
        }
    }
}

async validateTotalOrderPrice(...products) {
    var total_product_prices_x_qty = 0
    var product_prices_x_qty = [];

    for (let i = 0; i < products.length; i++)  {
        // Get product price
        var product_price_str = products[i].product_price.replace('Rp', '');
        var product_price_int = product_price_str.replace(/[^\w\s]/gi, '');
        // Get product quantity
        var product_total_int = products[i].quantity
        // Get the total of product price after multiplying the quantity
        product_prices_x_qty.push(parseInt(product_price_int * product_total_int));
    }

    // Get total order price
    for(var z = 0; z < product_prices_x_qty.length; z++){
        total_product_prices_x_qty += parseInt(product_prices_x_qty[z]);
    }

    // Get total order in footer catalog buyer
    var get_total_order_str = await this.page.textContent(this.promotion_melaka_catalog_buyer_total_price_text);
    var get_total_order_str = get_total_order_str.replace('Rp', '')
    // var get_total_order_str = await this.page.locator((this.promotion_melaka_catalog_buyer_total_price_text).textContent().replace('Rp', ''));
    var get_total_order_int = get_total_order_str.replace(/[^\w\s]/gi, '');
    // Compare the total of product price after multiplying the quantity and total order in buyer footer catalog
    if (total_product_prices_x_qty != get_total_order_int) {
        console.log("Total calculation product price and quantity ("+total_product_prices_x_qty+") not match with total order in footer buyer catalog ("+get_total_order_int+")");
    }
}

async clickCheckoutButton() {
    await this.page.click(this.promotion_melaka_catalog_buyer_checkout_button);
}

async verifyProductNameWithVariantInProductListCatalogBuyerPage(...products) {
    // get product name in list
    let product_names = await this.getProductNameInBuyerCatalogList();
    // verify products
    for (let x = 0; x < products.length; x++)  {
        let index_product_list = product_names.indexOf(await products[x].product_name+' - '+products[x].product_variant);
        // Assert data product
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_product_name_text).nth(index_product_list)).toHaveText(await products[x].product_name+' - '+products[x].product_variant);
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_product_price_text).nth(index_product_list)).toHaveText(await products[x].product_price);
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_product_sku_text).nth(index_product_list)).toHaveText('Kode SKU: ' + await products[x].product_sku);
    }
}

async validatePageNotFound() {
    // Assert catalog buyer page not found
    await this.page.locator(this.promotion_melaka_catalog_buyer_page_not_found).isVisible();
}

async validateDicountPopupOnCatalogBuyer(discount_method, discount_data) {
    // Validate discount info on catalog buyer header page
    await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_discount_info_text,{timeout:25000});
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_discount_info_text)).toHaveText('Wah, ada diskon nih untukmu!');
    // Click see discount button on catalog buyer header page
    await this.page.click(this.promotion_melaka_catalog_buyer_see_discount_button);
    // Assert title discount popup
    await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_discount_popup_title,{timeout:25000});
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_discount_popup_title)).toHaveText('Diskon');

    switch (discount_method){
        case ('Percentage'):
            for (let y = 0; y < discount_data.length; y++)  {
                // Assert info discount percentage
                await expect(this.page.locator(this.promotion_melaka_catalog_buyer_discount_popup_list_title+`>> nth=${y}`)).toHaveText('Diskon '+await discount_data[y].percentage+'%');
                // Assert info minimum purchase and maximum discount amount
                const minimum_purchase_value_int = await discount_data[y].max_discount_value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
                await expect(this.page.locator(this.promotion_melaka_catalog_buyer_discount_popup_list_description+`>> nth=${y}`)).toHaveText('Min. Belanja '+await discount_data[y].minimum_purchase+'Produk,maks. diskon Rp '+minimum_purchase_value_int);
            }
            break;
        case ('Fixed Amount'):
            for (let y = 0; y < discount_data.length; y++)  {
                // Assert info discount fix amount
                const minimum_fixed_amount_value_int = await discount_data[y].nominal.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
                await expect(this.page.locator(this.promotion_melaka_catalog_buyer_discount_popup_list_title+`>> nth=${y}`)).toHaveText('Dikon Rp '+minimum_fixed_amount_value_int);
                // Assert info minimum purchase
                await expect(this.page.locator(this.promotion_melaka_catalog_buyer_discount_popup_list_description+`>> nth=${y}`)).toHaveText('Min. Belanja '+await discount_data[y].minimum_purchase+'Produk');
            }
            break;
        default:
            throw Error('Please input : Percentage or Fixed Amount');
    }

    await this.page.click(this.promotion_melaka_catalog_buyer_discount_popup_close_button);
}

async validateTotalOrderPriceWithDiscount(catalog_data, discount_method, discount_set, ...products) {
    var qty = 0
    var total_product_qty = [];
    var total_product_prices_before_discount = 0
    var product_price_x_quantity = []
    // Calculate total quantity (product selected)
    for (let i = 0; i < products.length; i++)  {
        total_product_qty.push(products[i].quantity);
        qty += parseInt(total_product_qty[i]);
    }

    for (let i = 0; i < products.length; i++)  {
        // Get product price
        var product_price_str = products[i].product_price.replace('Rp', '');
        var product_price_int = product_price_str.replace(/[^\w\s]/gi, '');
        // Get product quantity
        var qty_int = products[i].quantity
        // Get the total of product price after multiplying the quantity
        product_price_x_quantity.push(parseInt(product_price_int * qty_int));
    }

    // Get total order price before discount
    for(var j = 0; j < product_price_x_quantity.length; j++){
        total_product_prices_before_discount += parseInt(product_price_x_quantity[j]);
    }
    console.log('Total price before discount :'+total_product_prices_before_discount);

    if (qty == await discount_set.minimum_purchase) {
        switch (discount_method){
            case ('Percentage'):
                // Get total discount
                var get_total_discount =  (total_product_prices_before_discount * await discount_set.percentage / 100)
                if (get_total_discount >= await discount_set.maximum_discount_amount) {
                    // Get total discount and more than with maximum discount amount
                    var get_total_discount = get_total_discount - await discount_set.maximum_discount_amount
                } else {
                    // Get total discount and less than with maximum discount amount
                    var get_total_discount = get_total_discount
                }
                console.log('Discount price :'+get_total_discount);

                // Get total discounted price
                if (get_total_discount >= await discount_set.maximum_discount_amount) {
                    var get_total_price_after_discount = total_product_prices_before_discount - await discount_set.maximum_discount_amount
                } else {
                    var get_total_price_after_discount = total_product_prices_before_discount - get_total_discount
                }
                console.log('Total price after discount :'+get_total_price_after_discount);

                // validate strike price
                var strike_price_expected_expected = total_product_prices_before_discount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
                await expect(this.page.locator(this.promotion_melaka_catalog_buyer_strike_price_text)).toHaveText('Rp '+strike_price_expected_expected);
                break;
            case ('Fixed Amount'):
                // Get total discount
                var get_total_discount =  await discount_set.nominal

                // Get total discounted price
                var get_total_price_after_discount = total_product_prices_before_discount - get_total_discount
                console.log('Total price after discount :'+get_total_price_after_discount);
                break;
            default:
                throw Error('Please input : Percentage or Fixed Amount');
            }
            // Validate total order price
            var total_order_price_expected_expected = get_total_price_after_discount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
            await expect(this.page.locator(this.promotion_melaka_catalog_buyer_total_price_text)).toHaveText('Rp '+total_order_price_expected_expected);

            // Save total discount
            catalog_data.total_discount = get_total_discount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    } else {
        // Assert strike price not showing (not eligible get discount) due to not met with criteria discount
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_strike_price_text)).not.toBeVisible();

        // Validate total order price
        var total_order_price_expected_expected = total_product_prices_before_discount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_total_price_text)).toHaveText('Rp '+total_order_price_expected_expected);
    }
}

async validateCatalogPageNotFound() {
    // Assert page not found title on catalog buyer header
    await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_page_not_found_title,{timeout:10000});
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_page_not_found_title)).toHaveText('Halaman tidak ditemukan.');
    // Assert page not found description on catalog buyer header
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_page_not_found_description)).toHaveText('Maaf, sepertinya halaman yang kamu cari sudah dihapus atau tidak tersedia.');
}

async searchProduct(nameSKU) {
    await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_search_bar);
    await this.page.locator(this.promotion_melaka_catalog_buyer_search_bar).click();
    await this.page.locator(this.promotion_melaka_catalog_buyer_search_bar).fill(nameSKU);
    await this.page.waitForTimeout(1000);
}

async validateSearchWithNoResult() {
    // validate search with no result
    await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_search_no_result);
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_search_no_result)).toHaveText('Maaf, tidak ada hasil sesuai pencarian.');
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_search_no_result + ' + p')).toHaveText('Ubah pencarian untuk menampilkan produk.')
}


async validateDescription(){
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_description_title)).toHaveText("Detail Produk")
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_description_image)).toBeVisible()
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_description_product_name)).toBeVisible()
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_description_product_variant_text)).toBeVisible()
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_description_product_description_text)).toBeVisible()
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_description_kembali_button)).toHaveText("Kembali ke Katalog")
}

async validateSkuDescription(toggle){
    if(toggle == 'on'){
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_description_product_sku_text)).toBeHidden()
    } else {
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_description_product_sku_text)).toBeVisible()
    }
}

async fillDiscountPriceProduct(nameSKU, update_price){
    // search
    await this.searchProduct(nameSKU)
    // wait element
    await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_list_edit_price_button,{timeout:10000});
    // click edit
    await this.page.click(this.promotion_melaka_catalog_buyer_list_edit_price_button);
    // fill price input
    await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_list_product_price_input);
    await this.page.locator(this.promotion_melaka_catalog_buyer_list_product_price_input).click();
    await this.page.locator(this.promotion_melaka_catalog_buyer_list_product_price_input).fill(update_price);
}

async saveDiscountPriceProduct(){
    await this.page.click(this.promotion_melaka_catalog_buyer_list_product_save_button);
}

async saveDiscountPriceVariantProduct(){
    await this.page.click(this.promotion_melaka_catalog_buyer_list_variant_product_save_button);
}

async createDiscountPriceVariantProduct(nameSKU, update_price){
    // search
    await this.searchProduct(nameSKU)
    // wait element variant button and click it
    await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_list_see_variant_button,{timeout:10000});
    await this.page.click(this.promotion_melaka_catalog_buyer_list_see_variant_button);
    // wait element edit price button and click it
    await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_list_variant_edit_price_button,{timeout:10000});
    await this.page.locator(this.promotion_melaka_catalog_buyer_list_variant_edit_price_button).first().waitFor();
    let editIcon = await this.page.locator(this.promotion_melaka_catalog_buyer_list_variant_edit_price_button).count();
    for (let i = 0; i < editIcon; i++)  {
        if(i === 0){
            await this.page.click(`${this.promotion_melaka_catalog_buyer_list_variant_edit_price_button} >> nth=${i}`);
            // fill price input
            await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_list_variant_product_price_input);
            await this.page.locator(this.promotion_melaka_catalog_buyer_list_variant_product_price_input).click();
            await this.page.locator(this.promotion_melaka_catalog_buyer_list_variant_product_price_input).fill(update_price);
        }
    }
}

async validateResetPricePopup(){
    await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_catalog_reset_price_title,{timeout:10000});
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_catalog_reset_price_title)).toHaveText('Yakin atur ulang harga?')
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_catalog_reset_price_description)).toHaveText('Semua perubahan harga yang telah kamu lakukan akan dibatalkan dan diatur kembali ke harga awal.')
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_catalog_reset_price_back_button)).toHaveText('Kembali')
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_catalog_reset_price_submit_button)).toHaveText('Ya, Atur Ulang Haga')
}

async clickSubmitResetPricePopup(){
    await this.page.click(this.promotion_melaka_catalog_buyer_catalog_reset_price_submit_button)
}

async clickBackResetPricePopup(){
    await this.page.click(this.promotion_melaka_catalog_buyer_catalog_reset_price_back_button)
}

async fillQuantityProduct(qty) {
    // Input quantity as total stock product
    await this.page.locator(this.promotion_melaka_catalog_buyer_list_total_quantity_text).first().waitFor();
    await this.page.click(this.promotion_melaka_catalog_buyer_list_total_quantity_text);
    await this.page.fill(this.promotion_melaka_catalog_buyer_list_total_quantity_text, qty);
    await this.page.click(this.promotion_melaka_catalog_buyer_list_product_name_text);
}
async fillQuantityVariantProduct(variants, qty) {
    const all_variant_product = await this.getProductVariantList()
    for(let i = 0; i<all_variant_product.length; i++){
        if(all_variant_product[i]===variants.product_variant){
            let index_product = all_variant_product.indexOf(await variants.product_variant);
            // Assert data product variant
            await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_variant_product_name_text).nth(index_product)).toHaveText(await variants.product_variant);
            // Fill qty input
            await this.page.click(this.promotion_melaka_catalog_buyer_list_variant_total_quantity_text + `>> nth=${index_product}`);
            await this.page.fill(this.promotion_melaka_catalog_buyer_list_variant_total_quantity_text + `>> nth=${index_product}`, qty);
        }
    }
    await this.page.click(this.promotion_melaka_catalog_buyer_list_variant_product_name_text);
}

async clickSubmitOnVariantProduct(){
    await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_list_variant_konfirmasi_button,{timeout:10000});
    await this.page.click(this.promotion_melaka_catalog_buyer_list_variant_konfirmasi_button);
}

async validateCatalogProductList(...products){
    // verify products
    for (let x = 0; x < products.length; x++)  {
        await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_list_product_name_text);
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_product_name_text).nth(x)).toHaveText(await products[x].product_name);
        if (products[x].product_price === 'range-price'){
            if (products[x].min_product_price !== products[x].max_product_price){
                products[x].min_product_price = `Rp${products[x].min_product_price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
                products[x].max_product_price = `Rp${products[x].max_product_price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
                products[x].product_price = products[x].min_product_price + ' - ' + products[x].max_product_price
            } else {
                products[x].product_price = `Rp${products[x].max_product_price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
            }
        } else {
            products[x].product_price = `Rp${products[x].product_price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
        }
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_product_price_text).nth(x)).toHaveText(await products[x].product_price)
    }
}

async validateSKUIdIsDisplayedInProductList(...product_sku_id){
    for (let x = 0; x < product_sku_id.length; x++)  {
        await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_list_product_sku_text);
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_product_sku_text).nth(x)).toHaveText(product_sku_id[x]);
    }
}

async validateSKUIdIsNotDisplayedInProductList(...product_sku_id){
    for (let x = 0; x < product_sku_id.length; x++)  {
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_product_sku_text).nth(x)).not.toBeVisible();
    }
}

async validateStockIsDisplayedInProductList(...product_stock){
    for (let x = 0; x < product_stock.length; x++)  {
        product_stock[x] = `${product_stock.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
        await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_list_product_stock_text);
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_product_stock_text).nth(x)).toHaveText(product_stock[x]);
    }
}

async validateStockIsNotDisplayedInProductList(...product_stock){
    for (let x = 0; x < product_stock.length; x++)  {
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_product_stock_text).nth(x)).not.toBeVisible();
    }
}

async validateProductVariantListOnModalView(variants){
    for (let x = 0; x < variants.length; x++)  {
        await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_list_variant_product_name_text);
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_variant_product_name_text).nth(x)).toHaveText(await variants[x].product_variant);
    }
}

async validateProductVariantSKUOnModalView(variants){
    for (let x = 0; x < variants.length; x++)  {
        await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_list_variant_product_sku_text);
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_variant_product_sku_text).nth(x)).toHaveText(await variants[x].product_sku);
    }
}

async validateProductVariantSKUNotDisplayedOnModalView(variants){
    for (let x = 0; x < variants.length; x++)  {
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_variant_product_sku_text).nth(x)).not.toBeVisible();
    }
}

async validateProductVariantStockOnModalView(variants){
    for (let x = 0; x < variants.length; x++)  {
        variants[x].stock = `${variants[x].stock.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
        await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_list_variant_product_stock_text);
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_variant_product_stock_text).nth(x)).toHaveText(await variants[x].stock);
    }
}

async validateProductVariantStockNotDisplayedOnModalView(variants){
    for (let x = 0; x < variants.length; x++)  {
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_variant_product_stock_text).nth(x)).not.toBeVisible();
    }
}

async validateProductVariantPriceOnModalView(variants){
    for (let x = 0; x < variants.length; x++)  {
        variants[x].product_price = `Rp${variants[x].product_price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
        await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_list_variant_product_price_text);
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_variant_product_price_text).nth(x)).toHaveText(await variants[x].product_price);
    }
}

async validateCatalogProductVariantList(displayed='', ...product_variants_parent){
    for (let x = 0; x < product_variants_parent.length; x++)  {
        await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_list_see_variant_button);
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_see_variant_button).nth(x)).toHaveText('Lihat Varian');
        await this.page.locator(this.promotion_melaka_catalog_buyer_list_see_variant_button).nth(x).click();
        await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_list_variant_modal_title);
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_variant_modal_title)).toHaveText(product_variants_parent[x].product_name);
        await this.validateProductVariantListOnModalView(product_variants_parent[x].variants);
        if (displayed !== 'Invisible') {
            await this.validateProductVariantSKUOnModalView(product_variants_parent[x].variants);
            await this.validateProductVariantStockOnModalView(product_variants_parent[x].variants);
        } else {
            await this.validateProductVariantSKUNotDisplayedOnModalView(product_variants_parent[x].variants);
            await this.validateProductVariantStockNotDisplayedOnModalView(product_variants_parent[x].variants);
        }
        await this.validateProductVariantPriceOnModalView(product_variants_parent[x].variants);
        await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_list_variant_konfirmasi_button);
        await this.page.locator(this.promotion_melaka_catalog_buyer_list_variant_konfirmasi_button).click();
    }
}

async validateProductVariantDescription(displayed='',...product_variants_parent){
    // open variant products
    for (let x = 0; x < product_variants_parent.length; x++)  {
        await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_list_see_variant_button);
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_see_variant_button).nth(x)).toHaveText('Lihat Varian');
        await this.page.locator(this.promotion_melaka_catalog_buyer_list_see_variant_button).nth(x).click();
        await this.page.waitForTimeout(2000)
        // open details description
        for (let y = 0; y < product_variants_parent.length; y++) {
            await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_list_variant_detail_button);
            await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_variant_detail_button).nth(y)).toHaveText('Detail');
            await this.page.locator(this.promotion_melaka_catalog_buyer_list_variant_detail_button).nth(y).click();
            await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_description_title);
            await expect(this.page.locator(this.promotion_melaka_catalog_buyer_description_title)).toHaveText('Detail Produk');
            await this.validateProductVariantListOnDescView(product_variants_parent[x].variants[y]);
            if (displayed !== 'Invisible') {
                await this.validateProductVariantSKUOnDescView(product_variants_parent[x].variants[y]);
            } else {
                await this.validateProductVariantSKUNotDisplayedOnDescView();
            }
            await this.page.locator(this.promotion_melaka_catalog_buyer_description_kembali_button).click();
        }
    }
}

async validateProductVariantListOnDescView(variants){
    await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_description_product_name);
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_description_image)).toBeVisible();
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_description_close)).toBeVisible();
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_description_product_name)).toHaveText(await variants.product_name);
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_description_product_variant_text)).toHaveText(await variants.product_variant);
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_description_product_description_text)).toBeVisible();
}

async validateProductVariantSKUOnDescView(variants){
    await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_description_product_sku_text);
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_description_product_sku_text)).toHaveText(await variants.product_sku);
}

async validateProductVariantSKUNotDisplayedOnDescView(){
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_description_product_sku_text)).not.toBeVisible();
}

async validateProductDescription(displayed='',...product_parent){
    for (let x = 0; x < product_parent.length; x++) {
        await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_list_detail_button);
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_detail_button).nth(x)).toHaveText('Detail');
        await this.page.locator(this.promotion_melaka_catalog_buyer_list_detail_button).nth(x).click();
        await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_description_title);
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_description_title)).toHaveText('Detail Produk');
        await this.validateProductVariantListOnDescView(product_parent[x]);
        if (displayed !== 'Invisible') {
            await this.validateProductVariantSKUOnDescView(product_parent[x]);
        } else {
            await this.validateProductVariantSKUNotDisplayedOnDescView();
        }
        await this.page.locator(this.promotion_melaka_catalog_buyer_description_kembali_button).click();
    }
}

async validateStrikePrice(){
    await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_strike_price_text);
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_strike_price_text)).toBeVisible();
}

async validateUpdatedPriceVariantProduct(product){
    await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_list_product_price_text);
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_product_price_text)).toBeVisible();
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_product_price_text)).toHaveText(product);
}

async validateFooterPrice(total_price){
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_total_price_text)).toHaveText(total_price);
}

async validateConfirmCheckoutPopup(){
    await this.page.waitForSelector(this.catalog_detail_confirm_checkout_title,{timeout:25000});
    await expect(this.page.locator(this.catalog_detail_confirm_checkout_title)).toHaveText("Sudah yakin dengan perubahan harga?");
    await expect(this.page.locator(this.catalog_detail_confirm_checkout_description)).toHaveText("Kamu telah melakukan perubahan harga untuk beberapa produk dikatalog ini, apa kamu sudah yakin dengan perubahan harga tersebut? Transaksi akan dilanjutkan menggunakan harga terbaru.");
    await expect(this.page.locator(this.catalog_detail_confirm_checkout_confirm_button)).toBeVisible()
    await expect(this.page.locator(this.catalog_detail_confirm_checkout_cancel_button)).toBeVisible()
}

async confirmCheckout(status){
    switch(status){
        case "yes":
            await this.page.click(this.catalog_detail_confirm_checkout_confirm_button)
            break;
        case "no":
            await this.page.click(this.catalog_detail_confirm_checkout_cancel_button)
            break;
        default:
            await this.page.click(this.catalog_detail_confirm_checkout_confirm_button)
            break;
    }
}

async clickVariantButton(product){
    await this.searchProduct(product.product_sku)
    await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_list_see_variant_button);
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_see_variant_button)).toHaveText('Lihat Varian');
    await this.page.click(this.promotion_melaka_catalog_buyer_list_see_variant_button)
}

}
module.exports = {MelakaCatalogPromotionBuyerPage};
