const { expect } = require("@playwright/test");
const { calculateDiscountAmount, calculateDiscountPercentage } = require('../../helper/roundingDiscountCalculator');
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
    this.promotion_melaka_catalog_buyer_list_plus_button_varian= '[data-testid="__button__variant-plus-quantity"]';

    
    // Catalog Detail Product
    this.promotion_melaka_catalog_buyer_list_product_name_text= '[data-testid="catalog-detail__text__product-title"]'; //existing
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

    this.icon_discount_value_in_list = '[data-testid="catalog-detail__text__product-percentage"]'
    this.icon_value_in_popup_konfirmasi = '[data-testid="__text__product-percentage"]'
    this.data_in_checkout_confirmation = '[class="px-4 py-3"]'
    this.catalog_product = '[data-testid="catalog-detail__image__product"]'
    this.pilih_varian_button = '[data-testid="catalog-product-detail__button__add-product-variant"]'
    this.varian = '[data-testid="catalog-product-detail__button__select-product-variant__attribute-value"]'
    this.varian_qtt = '[data-testid="catalog-product-detail__input__select-product-variant__item-quantity"]'
    this.tambahkan_button_popup_varian = '[data-testid="catalog-product-detail__button__checkout"]'
    this.lanjut_belanja_button = '[data-testid="catalog-product-detail__button__success-atc__continue-shopping"]'
    this.close_popup_varian = '[data-testid="catalog-product-detail__close"]'
    this.back_from_pdp = '[data-testid="catalog-melaka-promotion_buyer_checkout__button__back"]'
    this.price_product = '[data-testid="catalog-product-detail__text__total-price"]'

    this.b2b_product_name_list = '[data-testid="catalog-detail__text__product-name"]'
    this.base_price_product = '[data-testid="catalog-product-detail__text__select-product-variant__item-original-price"]'

    this.promotion_melaka_catalog_buyer_disc_promo_btn = '[data-testid="__button__discount-and-promotion"]'
    this.promotion_melaka_catalog_buyer_disc_promo_modal = '[data-testid="voucher-and-promotion-modal"]'
    this.promotion_name_promosi_ongkir = 'xpath=//*[@data-testid="promotion-card__text__title" and text()="Promosi Ongkir"]'
    this.melaka_catalog_promo_ongkir_max_disc = '[data-testid="promotion-card__text__promo-reward"]'
    this.min_order_promo_ongkir_in_promo_modal = '[data-testid="promotion-card__text__promo-requirement"]'
    this.promotion_list_modal_close_btn = '[data-testid="voucher-and-promotion-modal__close"]'
    this.promotion_melaka_catalog_buyer_cek_keranjang_btn = '[data-testid="catalog-product-detail__button__success-atc__open-cart"]'
    this.promotion_shipping_applied = 'xpath=//*[text()="Promosi Ongkir"]/../../..//*[@data-testid="promotion-card__text__auto-applied"]'

    this.user_name ='[data-testid="catalog-loyalty-details__text__user-name"]'
    this.point_loyalty_user = '[data-testid="catalog-loyalty-details__text__loyalty-points"]'
    this.voucher_name_in_voucher_list = '[data-testid="voucher-and-promotion-modal__text__title"]'
    this.entry_point_loyalty_btn = 'xpath=//div[@class="flex w-full flex-row justify-between"]'
    this.entry_point_login_b2c = '[data-testid="__button__b2c-login"]'
    this.total_voucher_digunakan = '[data-testid="catalog-loyalty-details__text__claimed-vouchers"]'
    this.keluar_akun_button = '[data-testid="__button__logout"]'

    this.catalog_product_item = 'xpath=//div[contains(@class, "gap-8")]'
    this.promotion_all_products_applied = '[data-testid="catalog-detail__text__product-percentage"]'
    this.harga_diubah_label = '[data-testid="catalog-detail__label__product-modified-price"]'
    this.tambah_diskon_order_button = '[data-testid="__button__add-order-discount"]'
    this.diskon_order_nominal_radio_button = '[data-testid="__radio__discount-type-nominal"]'
    this.custom_order_discount_field = '[data-testid="__input__discount-amount"]'
    this.apply_discount_order_button = '[data-testid="__button__apply-discount"]'
    this.order_discount_note_field = '[data-testid="__input__discount-notes"]'
    this.custom_order_discount_simpan_button = '[data-testid="__button__apply-discount"]'
    this.custom_order_discount_confirmation_popup = '[data-testid="salesperson-discount-confirmation-modal"]'
    this.lanjutkan_button_on_custom_discount_confirmation_popup = '[data-testid="salesperson-discount-confirmation-modal__button__confirm"]'
    this.order_discount_value_text = 'xpath = /html/body/div[2]/div/div/div/div/div/div[2]/div/div/div[2]/div/div[2]/div[1]/div[2]/p'
    this.diskon_order_percent_radio_button = '[data-testid="__radio__discount-type-percentage"]'
    this.harga_coret_total_payment_after_discount = '[data-testid="__text__original-price"]'

    this.container_product_cart = '[class="flex grow flex-col gap-1"]'
    this.custom_product_discount_button = '[data-testid="catalog-melaka-cart__button__add-salesperson-product-discount"]'
    this.custom_discount_nominal_radio_button = '[data-testid="__radio__discount-type-nominal"]'
    this.custom_product_discount_field = '[data-testid="cart-slider__salesperson-discount-modal__input__discount-amount"]'
    this.custom_product_discount_simpan_button = '[data-testid="cart-slider__salesperson-discount-modal__button__apply-discount"]'
    this.product_promo_percentage = '[data-testid="catalog-melaka-cart__text__product-percentage"]'
    this.harga_coret_product = '[data-testid="catalog-melaka-cart__text__product-price"]'
    this.product_price = '[data-testid="catalog-melaka-cart__text__product-updated-price"]'
    this.custom_discount_product_nominal_radio_button = '[data-testid="cart-slider__salesperson-discount-modal__radio__discount-type-nominal"]'
    this.custom_product_discount_note_field = '[data-testid="cart-slider__salesperson-discount-modal__input__discount-notes"]'
    this.custom_discount_product_percentage_radio_button = '[data-testid="cart-slider__salesperson-discount-modal__radio__discount-type-percentage"]'
}

async userGoToLoyaltyPage(){
    await this.page.waitForTimeout(1000); 
    await this.page.click(this.point_loyalty_user)
}

async userCheckOnLoginSession(CustomerData){
    console.log("")
    console.log ("------------ anda sedang berada di langkah : userCheckOnLoginSession -----------------")
    await this.page.waitForTimeout(2000);
    var user_name = await this.page.textContent(this.user_name);
    expect(user_name).toEqual(CustomerData.name);  
}
async sellerSearchFirstProduct(ProductData){
    console.log("")
    console.log ("------------ anda sedang berada di langkah : buyerSearchFirstProduct -----------------")

    await this.page.fill(this.promotion_melaka_catalog_buyer_search_bar,ProductData.product_name1)
    await this.page.waitForTimeout(2000);
    var product_search_result = await this.page.textContent(this.b2b_product_name_list);
    var product_search_result_trim = product_search_result.trim()
    console.log("buyerSearchFirstProduct = " + product_search_result_trim);
    expect(product_search_result_trim).toEqual(ProductData.product_name1);  
}

async sellerSearchFScondProduct(ProductData){
    console.log("")
    console.log ("------------ anda sedang berada di langkah : buyerSearchFirstProduct -----------------")

    await this.page.fill(this.promotion_melaka_catalog_buyer_search_bar,ProductData.product_name2)
    await this.page.waitForTimeout(2000);
    var product_search_result = await this.page.textContent(this.b2b_product_name_list);
    var product_search_result_trim = product_search_result.trim()
    console.log("buyerSearchFirstProduct = " + product_search_result_trim);
    expect(product_search_result_trim).toEqual(ProductData.product_name2);  
}

async buyerGoToProductListFromPopupChooseVarian(){
    console.log("")
    console.log(" --------------- ada ada di step : buyerGoToProductListFromPopupChooseVarian -----------------")
    console.log("")
    
    await this.page.click(this.close_popup_varian)
    await this.page.waitForTimeout(1000); 
    await this.page.click(this.back_from_pdp)
    await this.page.waitForTimeout(1000); 
}

async buyerLanjutSearchAnotherProduct(){
    console.log("")
    console.log(" --------------- ada ada di step : BuyerLanjutSearchAnotherProduct -----------------")
    console.log("")
    
    await this.page.click(this.lanjut_belanja_button)
    await this.page.waitForTimeout(2000); 
}

async buyerAddVarianProduct(){
    console.log("")
    console.log(" --------------- ada ada di step : buyerAddVarianProduct -----------------")
    console.log("")
    
    await this.page.click(this.tambahkan_button_popup_varian)
    await this.page.waitForTimeout(2000); 
}

async buyerChooseVarian2(ProductData){
    console.log("")
    console.log(" --------------- ada ada di step : buyerChooseVarian1 -----------------")
    console.log("")

    const sizeCount = await this.page.locator(this.varian).count();
    for (let i = 0; i < sizeCount; i++) {
        const sizeText = await this.page.locator(this.varian+">> nth="+i).textContent();
        if (sizeText.trim() === ProductData.varian_product_name2) {
            await this.page.click(this.varian+">> nth="+i, {timeout:20000});
            console.log(sizeText);
            break;
        }
    }
}

async buyerInputQttVarian2(ProductData, price_perproduct){
    console.log("")
    console.log(" --------------- ada ada di step : buyerInputQttVarian1 -----------------")
    console.log("")

    await this.page.waitForTimeout(2000); 

    await this.page.fill(this.varian_qtt,ProductData.quantity2)

    var price_product = await this.page.textContent(this.price_product);
    console.log("price_product = ",price_product)
    var price_product_int = parseInt(price_product.replace(/\D/g, ""));
    price_perproduct.product2 = price_product_int
    ProductData.initial_price_product2 = price_product_int

    if (await this.page.locator(this.base_price_product).isVisible()) {
        var base_price_product = await this.page.textContent(this.base_price_product);
        console.log("base_price_product = ", base_price_product)
        var base_price_product_int = parseInt(base_price_product.replace(/\D/g, ""));

        ProductData.base_price_product_2 = base_price_product_int
    }
    else{
        ProductData.base_price_product_2 = price_product_int
    }

}

async buyerChooseVarian1(ProductData){
    console.log("")
    console.log(" --------------- ada ada di step : buyerChooseVarian1 -----------------")
    console.log("")

    const sizeCount = await this.page.locator(this.varian).count();
    for (let i = 0; i < sizeCount; i++) {
        const sizeText = await this.page.locator(this.varian+">> nth="+i).textContent();
        if (sizeText.trim() === ProductData.varian_product_name1) {
            await this.page.click(this.varian+">> nth="+i, {timeout:20000});
            console.log(sizeText);
            break;
        }
    }
}

async buyerInputQttVarian1(ProductData, price_perproduct){
    console.log("")
    console.log(" --------------- ada ada di step : buyerInputQttVarian1 -----------------")
    console.log("")

    await this.page.waitForTimeout(2000); 


    await this.page.fill(this.varian_qtt,ProductData.quantity1)

    var price_product = await this.page.textContent(this.price_product);
    console.log("price_product = ", price_product)
    var price_product_int = parseInt(price_product.replace(/\D/g, ""));

    price_perproduct.product1 = price_product_int
    ProductData.initial_price_product1 = price_product_int


    if (await this.page.locator(this.base_price_product).isVisible()) {
        var base_price_product = await this.page.textContent(this.base_price_product);
        console.log("base_price_product = ", base_price_product)
        var base_price_product_int = parseInt(base_price_product.replace(/\D/g, ""));

        ProductData.base_price_product_1 = base_price_product_int

    }
    else {
        ProductData.base_price_product_1 = price_product_int
        console.log("base_price_product_1 = ", price_product_int)

    }
}

async buyerGoToChooseVarianPopup(){
    console.log("")
    console.log(" --------------- ada ada di step : buyerGoToChooseVarianPopup -----------------")
    console.log("")
    
    await this.page.click(this.pilih_varian_button)
    await this.page.waitForTimeout(2000); 
}

async buyerGoToDetailProduct(){
    console.log("")
    console.log(" --------------- ada ada di step : buyerGoToDetailProduct -----------------")
    console.log("")
    
    await this.page.click(this.catalog_product)
    await this.page.waitForTimeout(2000); 
}

async BuyervalidateDataInKonfirmasiCheckout(ProductData)
{
    console.log("")
    console.log(" --------------- ada ada di step : BuyervalidateDataInKonfirmasiCheckout -----------------")
    console.log("")
    console.log(" objek data  values:", ProductData);
    console.log("")

    const total_product_list_confirmation_checkout= await this.page.locator(this.data_in_checkout_confirmation).count();
    console.log('total_product_list_confirmation_checkout = ' + total_product_list_confirmation_checkout)

    for (let i = 0; i < total_product_list_confirmation_checkout; i++) 
    {
        const containerElements = await this.page.$$(this.data_in_checkout_confirmation+">> nth="+i);
        for (const container of containerElements) 
        {
            const testIdElements = await container.$$('[data-testid]');
            var testIdValues = {}
            for (const element of testIdElements) 
            {
                const testId = await element.getAttribute('data-testid');
                const value = await element.textContent();
                testIdValues[`[data-testid="${testId}"]`] = value;

            }
            console.log(testIdValues)

            if (testIdValues.hasOwnProperty(this.promotion_melaka_catalog_buyer_image_product_text)) 
            {
                const name = testIdValues[this.promotion_melaka_catalog_buyer_image_product_text]
                console.log(name)
                if (Object.values(ProductData).includes(name))
                {
                    console.log("product Name ditemukan.", name);
                }
            }      
            else 
            {
                console.log("product Name tidak ditemukan.");
            }

            if (testIdValues.hasOwnProperty(this.original_price_in_konfirmasi_checkout)) 
            {
                const basePrice = testIdValues[this.original_price_in_konfirmasi_checkout]
                console.log(basePrice)
                var basePrice_int = parseInt(basePrice.replace(/\D/g, ""));
                if (Object.values(ProductData).includes(basePrice_int))
                {
                    console.log("basePrice  ditemukan.", basePrice_int);
                }
            }      
            else 
            {
                console.log("basePrice tidak ditemukan.");
            }

            if (testIdValues.hasOwnProperty(this.icon_value_in_popup_konfirmasi)) 
            {
                const icon_value_in_popup_konfirmasi = testIdValues[this.icon_value_in_popup_konfirmasi]
                console.log(icon_value_in_popup_konfirmasi)
                var icon_value_in_popup_konfirmasi_int = parseInt(icon_value_in_popup_konfirmasi.replace(/\D/g, ""));
                if (Object.values(ProductData).includes(icon_value_in_popup_konfirmasi_int))
                {
                    console.log("baseicon_value_in_popup_konfirmasi Price  ditemukan.", icon_value_in_popup_konfirmasi_int);
                }
            }      
            else 
            {
                console.log("icon_value_in_popup_konfirmasi_int tidak ditemukan.");
            }

            if (testIdValues.hasOwnProperty(this.update_price_in_konfirmasi_checkout)) 
            {
                const update_price_in_konfirmasi_checkout = testIdValues[this.update_price_in_konfirmasi_checkout]
                console.log(update_price_in_konfirmasi_checkout)
                var update_price_in_konfirmasi_checkout_int = parseInt(update_price_in_konfirmasi_checkout.replace(/\D/g, ""));
                if (Object.values(ProductData).includes(update_price_in_konfirmasi_checkout_int))
                {
                    console.log("update_price_in_konfirmasi_checkout_int Price  ditemukan.", update_price_in_konfirmasi_checkout_int);
                }
            }      
            else 
            {
                console.log("update_price_in_konfirmasi_checkout_int tidak ditemukan.");
            }
            console.log("----------------")
        }
        console.log("-----vv-----")
        console.log(ProductData.base_price_product_1)
        console.log(ProductData.initial_price_product1)
        console.log(ProductData.product_name1)
        console.log("----vv--------")
        console.log(ProductData.base_price_product_2)
        console.log(ProductData.initial_price_product2)
        console.log(ProductData.product_name2)
        console.log("-----vv--------")
    }

    console.log("")
    console.log(" objek data  values:", ProductData);
    console.log("")
}

async selsChangeFirstProductPrice(priceUpdate, OrderData){
    console.log('')
    console.log('------ anda ada di step  = selsChangeProductPrice --------')
    console.log('')

    //Cek harga sebelum diubah
    const discount_percentage_product = await this.page.$$(this.icon_discount_value_in_list);
    if (discount_percentage_product.length > 0) {
        console.log("Product memiliki product promotion")
        const harga_coret_promo_product = await this.page.textContent(this.promotion_melaka_catalog_buyer_strike_price_text);
        const harga_coret_promo_product_int = parseInt(harga_coret_promo_product.replace(/\D/g, ""));
        console.log("harga produk sebelum diubah (harga coret) = " + harga_coret_promo_product_int);
        await this.page.waitForTimeout(2000); 
        OrderData.harga_sebelum_diubah1 = harga_coret_promo_product_int

    } else {
        console.log("Product tidak memiliki product promotion")
        const original_price_product = await this.page.textContent(this.promotion_melaka_catalog_buyer_list_product_price_text);
        const original_price_product_int = parseInt(original_price_product.replace(/\D/g, ""));
        console.log("harga produk sebelum diubah (original price) = " + original_price_product_int);
        await this.page.waitForTimeout(2000); 
        OrderData.harga_sebelum_diubah1 = original_price_product_int
    }

    await this.page.click(this.promotion_melaka_catalog_buyer_list_edit_price_button)
    await this.page.fill(this.promotion_melaka_catalog_buyer_list_product_price_input,priceUpdate.product1)
    await this.page.click(this.promotion_melaka_catalog_buyer_list_product_save_button)
    await this.page.waitForTimeout(2000); 

    const harga_diubah_label_visible = await this.page.textContent(this.harga_diubah_label);
    expect(harga_diubah_label_visible).toBe('Harga Diubah');
}

async selsChangeSecondProductPrice(priceUpdate, OrderData){
    console.log('')
    console.log('------ anda ada di step  = selsChangeSecondProductPrice --------')
    console.log('')

    //Cek harga sebelum diubah
    const discount_percentage_product = await this.page.$$(this.icon_discount_value_in_list);
    if (discount_percentage_product.length > 0) {
        console.log("Product memiliki product promotion")
        const harga_coret_promo_product = await this.page.textContent(this.promotion_melaka_catalog_buyer_strike_price_text);
        const harga_coret_promo_product_int = parseInt(harga_coret_promo_product.replace(/\D/g, ""));
        console.log("harga produk sebelum diubah (harga coret)= " + harga_coret_promo_product_int);
        await this.page.waitForTimeout(2000); 
        OrderData.harga_sebelum_diubah2 = harga_coret_promo_product_int

    } else {
        console.log("Product tidak memiliki product promotion")
        const original_price_product = await this.page.textContent(this.promotion_melaka_catalog_buyer_list_product_price_text);
        const original_price_product_int = parseInt(original_price_product.replace(/\D/g, ""));
        console.log("harga produk sebelum diubah (original price)= " + original_price_product_int);
        await this.page.waitForTimeout(2000); 
        OrderData.harga_sebelum_diubah2 = original_price_product_int
    }

    await this.page.click(this.promotion_melaka_catalog_buyer_list_edit_price_button)
    await this.page.fill(this.promotion_melaka_catalog_buyer_list_product_price_input,priceUpdate.product2)
    await this.page.click(this.promotion_melaka_catalog_buyer_list_product_save_button)
    await this.page.waitForTimeout(2000); 

    const harga_diubah_label_visible = await this.page.isVisible(this.harga_diubah_label);
    //expect(harga_diubah_label_visible).toBe('Harga Diubah');
}

async BuyervalidateDataInKonfirmasiCheckoutxx(OrderData, ProductData){
    console.log('')
    console.log('------ anda ada di step  = BuyervalidateDataInKonfirmasiCheckout --------')
    console.log('')
    const icon_value_in_popup_konfirmasi= await this.page.locator(this.icon_value_in_popup_konfirmasi).count();
    console.log('ada berapa icon diskon = ' + icon_value_in_popup_konfirmasi)
    const icon = {}; 
    for (let i = 0; i < icon_value_in_popup_konfirmasi; i++) 
    {
        const icon_discount =  await this.page.locator(this.icon_value_in_popup_konfirmasi).nth(i).textContent();
        console.log(`iconDiskon${i + 1}: ${icon_discount}`); 
        var icon_discount_int = parseInt(icon_discount.replace(/\D/g, ""));
        icon[`hargaCoret${i + 1}`] = icon_discount_int; 
        if (!Object.values(ProductData).includes(icon_discount_int)) {
            throw new Error(`Error: '${icon_discount_int}' diskon icon value tidak ditemukan dalam ProductData.`);
        }
        console.log(`'${icon_discount_int}' << harga coret >> dalam ProductData!`);
    }
    console.log("")


    const original_price_in_konfirmasi_checkout= await this.page.locator(this.original_price_in_konfirmasi_checkout).count();
    console.log('ada berapa diskon harga coret = ' + original_price_in_konfirmasi_checkout)
    const hargaCoret = {}; 
    for (let i = 0; i < original_price_in_konfirmasi_checkout; i++) {
        const harga_coret =  await this.page.locator(this.original_price_in_konfirmasi_checkout).nth(i).textContent();
        console.log(`hargaCoret${i + 1}: ${harga_coret}`); 
        var harga_coret_int = parseInt(harga_coret.replace(/\D/g, ""));
        hargaCoret[`hargaCoret${i + 1}`] = harga_coret_int; 
        if (!Object.values(ProductData).includes(harga_coret_int)) {
            throw new Error(`Error: '${harga_coret_int}' tidak ditemukan dalam ProductData.`);
            // Hentikan eksekusi jika data tidak ditemukan
        }
        console.log(`'${harga_coret_int}' << harga coret >> dalam ProductData!`);
    }

    const total_product_list_confirmation_checkout= await this.page.locator(this.promotion_melaka_catalog_buyer_image_product_text).count();
    console.log('total_product_list_confirmation_checkout = ' + total_product_list_confirmation_checkout)

    const produkName = {}; 
    const productPrice = {}; 
    const productQtt = {};
    const dataKonfirmasiCheckout = {}
    for (let i = 0; i < total_product_list_confirmation_checkout; i++) {
        const name =  await this.page.locator(this.promotion_melaka_catalog_buyer_image_product_text).nth(i).textContent();
        console.log(`produkName${i + 1}: ${name}`);  
        produkName[`produkName${i + 1}`] = name; 
        if (!Object.values(ProductData).includes(name)) {
            throw new Error(`Error: '${name}' tidak ditemukan dalam ProductData.`);
            // Hentikan eksekusi jika data tidak ditemukan
        }
        console.log(`'${name}' ditemukan dalam ProductData!`);
        
        const final_product_price =  await this.page.locator(this.update_price_in_konfirmasi_checkout).nth(i).textContent();
        console.log(`productPrice${i + 1}: ${final_product_price}`);  
        var price_int = parseInt(final_product_price.replace(/\D/g, ""));
        productPrice[`productPrice${i + 1}`] = price_int; 
        if (!Object.values(ProductData).includes(price_int)) {
            throw new Error(`Error: '${price_int}' tidak ditemukan dalam ProductData.`);
        }
        console.log(`'${price_int}' ditemukan dalam ProductData!`);  

        const qtt_product =  await this.page.locator(this.qtt_product_in_konfirmasi_checkout).nth(i).inputValue();
        console.log(`productQtt${i + 1}: ${qtt_product}`);  
        productQtt[`productQtt${i + 1}`] = qtt_product; 
            if (!Object.values(ProductData).includes(qtt_product)) {
                throw new Error(`Error: '${qtt_product}' tidak ditemukan dalam ProductData.`);
            }
            console.log(`'${qtt_product}' ditemukan dalam ProductData!`);

        dataKonfirmasiCheckout[`dataCheckout${i + 1}`] = {name, price_int, qtt_product }
    }
      console.log('Nama Produk:', produkName);
      console.log('Nama Produk:', productPrice);
      console.log('Nama Produk:', productQtt);
      console.log('--------- data -------:', dataKonfirmasiCheckout)
    
    var promotion_melaka_catalog_buyer_list_counter_total_product_selected_text = await this.page.textContent(this.promotion_melaka_catalog_buyer_list_counter_total_product_selected_text)
    console.log('total qtt = ' + promotion_melaka_catalog_buyer_list_counter_total_product_selected_text)
      
    var promotion_melaka_catalog_buyer_total_price_text = await this.page.textContent(this.promotion_melaka_catalog_buyer_total_price_text+">> nth=1")
    var promotion_melaka_catalog_buyer_total_price_text_int = parseInt(promotion_melaka_catalog_buyer_total_price_text.replace(/\D/g, ""));
    console.log('total harga = ' + promotion_melaka_catalog_buyer_total_price_text_int)
    expect(OrderData.total_price).toEqual(promotion_melaka_catalog_buyer_total_price_text_int)
    
    console.log('')
}

async buyerlanjutkanCheckout(){
    await this.page.click(this.promotion_melaka_catalog_buyer_checkout_button+">> nth=2")
    await this.page.waitForTimeout(2000); 

}

async selslanjutkanCheckout(){
    await this.page.waitForTimeout(1000); 
    await this.page.click(this.promotion_melaka_catalog_buyer_checkout_button+">> nth=1")
}

async validateFirstProductVarianDataInKonfirmasiCheckout(ProductData, single_product_a){
    await this.page.waitForTimeout(1000); 

    var promotion_melaka_catalog_buyer_image_product_text = await this.page.textContent(this.promotion_melaka_catalog_buyer_image_product_text+">> nth=0")
    console.log('nama prodak pertama = ' + promotion_melaka_catalog_buyer_image_product_text)
    expect(promotion_melaka_catalog_buyer_image_product_text).toEqual("Soft Case Handphone - "+ProductData.varian_product_name2);  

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

async buyerValidateTotalPembayaran(OrderData, price_perproduct){
    console.log("")
    console.log(" --------------- ada ada di step : buyerValidateTotalPembayaran -----------------")
    await this.page.waitForTimeout(1000); 

    var total_Pembayaran = await this.page.textContent(this.promotion_melaka_catalog_buyer_total_price_text)
    console.log('total pembayaran di list catalog = ' + total_Pembayaran)
    var total_Pembayaran_int = parseInt(total_Pembayaran.replace(/\D/g, ""));

    const price_calculation = Object.values(price_perproduct).reduce((total, current) => total + current, 0);
    console.log(price_perproduct.product1)
    console.log(price_perproduct.product2)

    console.log('totalHarga kalkulasi dari prodak yang di tambahkan = ' + price_calculation)
    expect(price_calculation).toEqual(total_Pembayaran_int); 

    OrderData.total_price = price_calculation

    console.log("")
}

async buyerSearchFirstProduct(ProductData){
    console.log("")
    console.log ("------------ anda sedang berada di langkah : buyerSearchFirstProduct -----------------")

    await this.page.fill(this.promotion_melaka_catalog_buyer_search_bar,ProductData.product_name1)
    await this.page.waitForTimeout(2000);
    var product_search_result = await this.page.textContent(this.promotion_melaka_catalog_buyer_list_product_name_text);
    var product_search_result_trim = product_search_result.trim()
    console.log("buyerSearchFirstProduct = " + product_search_result_trim);
    expect(product_search_result_trim).toEqual(ProductData.product_name1);  

}

async buyerAddQttProduct1(ProductData, price_perproduct){
    console.log("")
    console.log ("------------- anda sedang berada di langkah : buyerAddQttProduct1 ---------------")

    await this.page.waitForTimeout(1000);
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

    const elementHandle = await this.page.$(this.promotion_melaka_catalog_buyer_strike_price_text);
    const disconIconValue = await this.page.$(this.icon_discount_value_in_list);
    if (elementHandle) {
        // Jika elemen ada, ambil nilainya
        var promotion_melaka_catalog_buyer_strike_price_text = await this.page.textContent(this.promotion_melaka_catalog_buyer_strike_price_text)
        var promotion_melaka_catalog_buyer_strike_price_text_int = parseInt(promotion_melaka_catalog_buyer_strike_price_text.replace(/\D/g, ""));
        console.log("Nilai harga coret : ", promotion_melaka_catalog_buyer_strike_price_text);
        ProductData.base_price_product_1 = promotion_melaka_catalog_buyer_strike_price_text_int
    } else {
        console.log("ga ada harga coret");
        var promotion_melaka_catalog_buyer_list_product_price_text = await this.page.textContent(this.promotion_melaka_catalog_buyer_list_product_price_text)
        var promotion_melaka_catalog_buyer_list_product_price_text_int = parseInt(promotion_melaka_catalog_buyer_list_product_price_text.replace(/\D/g, ""));
        ProductData.base_price_product_1 = promotion_melaka_catalog_buyer_list_product_price_text_int
 
    }
    if (disconIconValue) {
        // Jika elemen ada, ambil nilainya
        var icon_discount_value_in_list = await this.page.textContent(this.icon_discount_value_in_list)
        var icon_discount_value_in_list_int = parseInt(icon_discount_value_in_list.replace(/\D/g, ""));
        console.log("Nilai value icon diskon prodak 1  : ", icon_discount_value_in_list_int);
        ProductData.iconValue1 = icon_discount_value_in_list_int
    } else {
        console.log("ga ada icon diskon coret");
    }

    var harga_product1 = await this.page.textContent(this.promotion_melaka_catalog_buyer_list_product_price_text)
    var harga_product1_int = parseInt(harga_product1.replace(/\D/g, ""));
    ProductData.initial_price_product1 = harga_product1_int
    price_perproduct.product1 = harga_product1_int
    console.log('harga prodak 1 = ' + harga_product1_int )
}

async buyerSearchScondProduct(ProductData){
    console.log("")
    console.log ("------------ anda sedang berada di langkah : buyerSearchScondProduct ------------")
    await this.page.fill(this.promotion_melaka_catalog_buyer_search_bar,ProductData.product_name2)
    await this.page.waitForTimeout(2000);
    var product_search_result = await this.page.textContent(this.promotion_melaka_catalog_buyer_list_product_name_text);
    console.log("product_search_result = " + product_search_result);
}

async buyerAddQttProduct2(ProductData, price_perproduct){
    console.log("")
    console.log ("----------- anda sedang berada di langkah : buyerAddQttProduct2 ----------- ")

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

    const elementHandle = await this.page.$(this.promotion_melaka_catalog_buyer_strike_price_text);
    const disconIconValue = await this.page.$(this.icon_discount_value_in_list);
    if (elementHandle) {
        // Jika elemen ada, ambil nilainya
        var promotion_melaka_catalog_buyer_strike_price_text = await this.page.textContent(this.promotion_melaka_catalog_buyer_strike_price_text)
        var promotion_melaka_catalog_buyer_strike_price_text_int = parseInt(promotion_melaka_catalog_buyer_strike_price_text.replace(/\D/g, ""));
        console.log("Nilai harga coret : ", promotion_melaka_catalog_buyer_strike_price_text);
        ProductData.base_price_product_2 = promotion_melaka_catalog_buyer_strike_price_text_int
    } else {
        console.log("ga ada harga coret");
        var promotion_melaka_catalog_buyer_list_product_price_text = await this.page.textContent(this.promotion_melaka_catalog_buyer_list_product_price_text)
        var promotion_melaka_catalog_buyer_list_product_price_text_int = parseInt(promotion_melaka_catalog_buyer_list_product_price_text.replace(/\D/g, ""));
        ProductData.base_price_product_2 = promotion_melaka_catalog_buyer_list_product_price_text_int
    }
    if (disconIconValue) {
        // Jika elemen ada, ambil nilainya
        var icon_discount_value_in_list = await this.page.textContent(this.icon_discount_value_in_list)
        var icon_discount_value_in_list_int = parseInt(icon_discount_value_in_list.replace(/\D/g, ""));
        console.log("Nilai value icon diskon prodak 1  : ", icon_discount_value_in_list_int);
        ProductData.iconValue1 = icon_discount_value_in_list_int
    } else {
        console.log("ga ada icon diskon coret");
    }

    var harga_product2 = await this.page.textContent(this.promotion_melaka_catalog_buyer_list_product_price_text+">> nth=0")
    var harga_product2_int = parseInt(harga_product2.replace(/\D/g, ""));
    ProductData.initial_price_product2 = harga_product2_int
    price_perproduct.product2 = harga_product2_int
    console.log('harga prodak 2 = ' + harga_product2_int )
}

async buyerAddQttVarian1(ProductData, price_perproduct){
    console.log("")
    console.log ("----------- anda sedang berada di langkah : buyerAddQttVarian1 ----------- ")
    
    const count = await this.page.locator(this.promotion_melaka_catalog_buyer_list_variant_product_name_text).count();
    console.log("<<<count>>>", count)
    for (let a = 0; a < count; a++) {
        const text =  await this.page.locator(this.promotion_melaka_catalog_buyer_list_variant_product_name_text).nth(a).textContent();
        if (text.trim() === ProductData.varian_product_name1) {
            await this.page.waitForTimeout(600);
            for (let i = 0; i < ProductData.quantity1; i++) 
        {
        await this.page.waitForTimeout(1000);
        await this.page.click(this.promotion_melaka_catalog_buyer_list_plus_button_varian+">> nth="+a, {timeout:20000});
        await this.page.waitForTimeout(1000); 
        }    

        const elementHandle = await this.page.$(this.promotion_melaka_catalog_buyer_strike_price_text);
        const disconIconValue = await this.page.$(this.icon_discount_value_in_list);
        if (elementHandle) {
            var promotion_melaka_catalog_buyer_strike_price_text = await this.page.textContent(this.promotion_melaka_catalog_buyer_strike_price_text)
            var promotion_melaka_catalog_buyer_strike_price_text_int = parseInt(promotion_melaka_catalog_buyer_strike_price_text.replace(/\D/g, ""));
            console.log("Nilai harga coret varian 1 : ", promotion_melaka_catalog_buyer_strike_price_text);
            ProductData.base_price_product_1 = promotion_melaka_catalog_buyer_strike_price_text_int
            
        } 
        else {
            console.log("ga ada harga coret varian 1");
            var promotion_melaka_catalog_buyer_list_product_price_text = await this.page.textContent(this.promotion_melaka_catalog_buyer_list_product_price_text)
            var promotion_melaka_catalog_buyer_list_product_price_text_int = parseInt(promotion_melaka_catalog_buyer_list_product_price_text.replace(/\D/g, ""));
            ProductData.base_price_product_1 = promotion_melaka_catalog_buyer_list_product_price_text_int
        }
        if (disconIconValue) {
           // Jika elemen ada, ambil nilainya
            var icon_discount_value_in_list = await this.page.textContent(this.icon_discount_value_in_list)
            var icon_discount_value_in_list_int = parseInt(icon_discount_value_in_list.replace(/\D/g, ""));
            console.log("Nilai value icon diskon prodak varian 1  : ", icon_discount_value_in_list_int);
            ProductData.iconValue1 = icon_discount_value_in_list_int
        }
        else {
            console.log("ga ada icon diskon coret varian 1");
        }
    
        const harga_product_count = await this.page.locator(this.promotion_melaka_catalog_buyer_strike_price_text).count()
        console.log("harga_product_count >>>>>> " , harga_product_count)
        if (harga_product_count > 0) {
           var harga_product1 = await this.page.textContent(this.promotion_melaka_catalog_buyer_list_variant_product_price_text+">> nth=0")
           var harga_product1_int = parseInt(harga_product1.replace(/\D/g, ""));
            ProductData.initial_price_product2 = harga_product1_int
            price_perproduct.product1 = harga_product1_int
            console.log('ada harga coret. harga prodak varian 1 = ' + harga_product1_int )
            ProductData.discount_perproduct1 = ProductData.base_price_product_1 - harga_product1_int
            console.log('ProductData.discount_perproduct1  = ' + ProductData.discount_perproduct1  )

        } 
        else {
            var harga_product1 = await this.page.textContent(this.promotion_melaka_catalog_buyer_list_product_price_text+">> nth=0")
            var harga_product1_int = parseInt(harga_product1.replace(/\D/g, ""));
            ProductData.initial_price_product1 = harga_product1_int
            price_perproduct.product1 = harga_product1_int
            console.log('harga prodak varian 1 = ' + harga_product1_int )
        }

        await this.page.click(this.promotion_melaka_catalog_buyer_list_variant_konfirmasi_button)

        await this.page.waitForTimeout(1000);
        console.log('qtt input varian : ' + ProductData.quantity1)
        var qtt = await this.page.textContent(this.promotion_melaka_catalog_buyer_list_counter_total_product_selected_text)
        console.log('qtt chart varian : ' + qtt)
        var total_total_product = parseInt(ProductData.quantity1)
        var qtt_int = parseInt(qtt)
        expect(qtt_int).toEqual(total_total_product); 
        
        break
        }
    } 
    console.log("")
    console.log(ProductData)
    console.log("")  
}

async buyerAddQttVarian2(ProductData, price_perproduct){
    console.log("")
    console.log ("----------- anda sedang berada di langkah : buyerAddQttVarian2 ----------- ")
    
    const count = await this.page.locator(this.promotion_melaka_catalog_buyer_list_variant_product_name_text).count();
    console.log("<<<count>>>", count)
    for (let a = 0; a < count; a++) {
        const text =  await this.page.locator(this.promotion_melaka_catalog_buyer_list_variant_product_name_text).nth(a).textContent();
        if (text.trim() === ProductData.varian_product_name2) {
            await this.page.waitForTimeout(600);
            for (let i = 0; i < ProductData.quantity2; i++) 
        {
        await this.page.waitForTimeout(1000);
        await this.page.click(this.promotion_melaka_catalog_buyer_list_plus_button_varian+">> nth="+a, {timeout:20000});
        await this.page.waitForTimeout(1000); 
        }    

        const elementHandle = await this.page.$(this.promotion_melaka_catalog_buyer_strike_price_text);
        const disconIconValue = await this.page.$(this.icon_discount_value_in_list);
        if (elementHandle) {
            var promotion_melaka_catalog_buyer_strike_price_text = await this.page.textContent(this.promotion_melaka_catalog_buyer_strike_price_text)
            var promotion_melaka_catalog_buyer_strike_price_text_int = parseInt(promotion_melaka_catalog_buyer_strike_price_text.replace(/\D/g, ""));
            console.log("Nilai harga coret varian 2 : ", promotion_melaka_catalog_buyer_strike_price_text);
            ProductData.base_price_product_2 = promotion_melaka_catalog_buyer_strike_price_text_int
        } 
        else {
            console.log("ga ada harga coret varian 2");
            var promotion_melaka_catalog_buyer_list_product_price_text = await this.page.textContent(this.promotion_melaka_catalog_buyer_list_product_price_text)
            var promotion_melaka_catalog_buyer_list_product_price_text_int = parseInt(promotion_melaka_catalog_buyer_list_product_price_text.replace(/\D/g, ""));
            ProductData.base_price_product_2 = promotion_melaka_catalog_buyer_list_product_price_text_int
        }
        if (disconIconValue) {
           // Jika elemen ada, ambil nilainya
            var icon_discount_value_in_list = await this.page.textContent(this.icon_discount_value_in_list)
            var icon_discount_value_in_list_int = parseInt(icon_discount_value_in_list.replace(/\D/g, ""));
            console.log("Nilai value icon diskon prodak varian 2  : ", icon_discount_value_in_list_int);
            ProductData.iconValue1 = icon_discount_value_in_list_int
        }
        else {
            console.log("ga ada icon diskon coret varian 2");
        }
    
        const harga_product_count = await this.page.locator(this.promotion_melaka_catalog_buyer_strike_price_text).count()
        console.log("harga_product_count >>>>>> " , harga_product_count)
        if (harga_product_count > 0) {
           var harga_product2 = await this.page.textContent(this.promotion_melaka_catalog_buyer_list_variant_product_price_text+">> nth="+a)
           var harga_product2_int = parseInt(harga_product2.replace(/\D/g, ""));
            ProductData.initial_price_product2 = harga_product2_int
            price_perproduct.product2 = harga_product2_int
            console.log('ada harga coret. harga prodak varian 2 = ' + harga_product2_int )
            ProductData.discount_perproduct2 = ProductData.base_price_product_2 - harga_product2_int
            console.log('ProductData.discount_perproduct2  = ' + ProductData.discount_perproduct2  )

        } 
        else {
            var harga_product2 = await this.page.textContent(this.promotion_melaka_catalog_buyer_list_product_price_text+">> nth="+a)
            var harga_product2_int = parseInt(harga_product2.replace(/\D/g, ""));
            ProductData.initial_price_product2 = harga_product2_int
            price_perproduct.product2 = harga_product2_int
            console.log('harga prodak varian 2 = ' + harga_product2_int )
        }

        await this.page.click(this.promotion_melaka_catalog_buyer_list_variant_konfirmasi_button)

        await this.page.waitForTimeout(1000);
        console.log('qtt input varian : ' + ProductData.quantity2)
        var qtt = await this.page.textContent(this.promotion_melaka_catalog_buyer_list_counter_total_product_selected_text)
        console.log('qtt chart varian : ' + qtt)
        var total_total_product = parseInt(ProductData.quantity2) + parseInt(ProductData.quantity1)
        var qtt_int = parseInt(qtt)
        expect(qtt_int).toEqual(total_total_product); 
        
        break
        }
    }   
    console.log("")
    console.log(ProductData)
    console.log("")
}

async buyerAddQttVarianxx(ProductData, price_perproduct){
    console.log("")
    console.log ("----------- anda sedang berada di langkah : buyerAddQttVarian1 ----------- ")

    const count = await this.page.locator(this.promotion_melaka_catalog_buyer_list_variant_product_name_text).count();
    console.log("<<<count>>>", count)
    for (let a = 0; a < count; a++) {
        const text =  await this.page.locator(this.promotion_melaka_catalog_buyer_list_variant_product_name_text).nth(a).textContent();
        if (text.trim() === ProductData.varian_product_name1) {
            await this.page.waitForTimeout(600);
            for (let i = 0; i < ProductData.quantity2; i++) 
            {
                await this.page.waitForTimeout(1000);
                await this.page.click(this.promotion_melaka_catalog_buyer_list_plus_button_varian+">> nth="+a, {timeout:20000});
                await this.page.waitForTimeout(1000); 
            }    
            await this.page.click(this.promotion_melaka_catalog_buyer_list_variant_konfirmasi_button)

            await this.page.waitForTimeout(1000);
            console.log('qtt input varian 1 : ' + ProductData.quantity1)
            var qtt = await this.page.textContent(this.promotion_melaka_catalog_buyer_list_counter_total_product_selected_text)
            console.log('qtt chart varian 1 : ' + qtt)
            expect(qtt).toEqual(ProductData.quantity1);  

            const elementHandle = await this.page.$(this.promotion_melaka_catalog_buyer_strike_price_text);
            const disconIconValue = await this.page.$(this.icon_discount_value_in_list);
            if (elementHandle) {
                 // Jika elemen ada, ambil nilainya
                var promotion_melaka_catalog_buyer_strike_price_text = await this.page.textContent(this.promotion_melaka_catalog_buyer_strike_price_text)
                var promotion_melaka_catalog_buyer_strike_price_text_int = parseInt(promotion_melaka_catalog_buyer_strike_price_text.replace(/\D/g, ""));
                console.log("Nilai harga coret varian 1 : ", promotion_melaka_catalog_buyer_strike_price_text);
                ProductData.base_price_product_1 = promotion_melaka_catalog_buyer_strike_price_text_int
            } 
            else {
                console.log("ga ada harga coret varian 1");
                var promotion_melaka_catalog_buyer_list_product_price_text = await this.page.textContent(this.promotion_melaka_catalog_buyer_list_product_price_text)
                var promotion_melaka_catalog_buyer_list_product_price_text_int = parseInt(promotion_melaka_catalog_buyer_list_product_price_text.replace(/\D/g, ""));
                ProductData.base_price_product_1 = promotion_melaka_catalog_buyer_list_product_price_text_int
            }
            if (disconIconValue) {
                // Jika elemen ada, ambil nilainya
                var icon_discount_value_in_list = await this.page.textContent(this.icon_discount_value_in_list)
                var icon_discount_value_in_list_int = parseInt(icon_discount_value_in_list.replace(/\D/g, ""));
                console.log("Nilai value icon diskon prodak varian 1  : ", icon_discount_value_in_list_int);
                ProductData.iconValue1 = icon_discount_value_in_list_int
            } else {
                 console.log("ga ada icon diskon coret varian 1");
            }

            var harga_product1 = await this.page.textContent(this.promotion_melaka_catalog_buyer_list_product_price_text+">> nth=0")
            var harga_product1_int = parseInt(harga_product1.replace(/\D/g, ""));
            ProductData.initial_price_product1 = harga_product1_int
            price_perproduct.product1 = harga_product1_int
            console.log('harga prodak varian 1 = ' + harga_product1_int ) 
            
            break
        }
    }   
}

async buyerClickCheckoutButton(){
    await this.page.click(this.promotion_melaka_catalog_buyer_checkout_button)
    await this.page.waitForTimeout(2000);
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
    await this.page.click(this.promotion_melaka_catalog_buyer_list_see_variant_button+">> nth=0")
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
    await this.page.waitForTimeout(2000);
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

async salesSearchFirstProductNoResult(ProductData) {
    console.log('=======Search First Product No Result=======');
    await this.page.fill(this.promotion_melaka_catalog_buyer_search_bar,ProductData.product_name1)
    await this.page.waitForTimeout(2000);
    // validate search with no result
    await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_search_no_result);
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_search_no_result)).toHaveText('Maaf, tidak ada hasil sesuai pencarian.');
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_search_no_result + ' + p')).toHaveText('Ubah pencarian untuk menampilkan produk.')
}

async salesSearchSecondProductNoResult(ProductData) {
    console.log('=======Search Second Product No Result=======');
    await this.page.fill(this.promotion_melaka_catalog_buyer_search_bar,ProductData.product_name2)
    await this.page.waitForTimeout(2000);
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

async buyerClickOnPromotionDiscBtnInHomepage(){
    await this.page.click(this.promotion_melaka_catalog_buyer_disc_promo_btn)
}

async buyerValidatePromoOngkirAvailableInPopup(promotion_create_data){
    console.log("---Validate Promosi Ongkir in Popup Promotion List---")

    await this.page.locator(this.promotion_melaka_catalog_buyer_disc_promo_modal);
    
    var promotion_name_card = await this.page.textContent(this.promotion_name_promosi_ongkir)
    expect(promotion_name_card).toEqual('Promosi Ongkir')
    console.log("Promotion title= "+ promotion_name_card)

    var max_disc_promo_ongkir_in_promo_modal = await this.page.textContent(this.melaka_catalog_promo_ongkir_max_disc);
    var max_disc_promo_ongkir_in_promo_modal_number = max_disc_promo_ongkir_in_promo_modal.replace(/[^\d]/g, '');
    expect(promotion_create_data.max_discount).toEqual(max_disc_promo_ongkir_in_promo_modal_number)
    console.log("Maksimum potongan discount shipping= "+ max_disc_promo_ongkir_in_promo_modal_number)

    var min_order_promo_ongkir_in_promo_modal = await this.page.textContent(this.min_order_promo_ongkir_in_promo_modal);
    var min_order_promo_ongkir_in_promo_modal_number = min_order_promo_ongkir_in_promo_modal.replace(/[^\d]/g, '');
    expect(promotion_create_data.min_nominal_order).toEqual(min_order_promo_ongkir_in_promo_modal_number)
    console.log("Minimum nominal order = "+ min_order_promo_ongkir_in_promo_modal_number)
}

async buyerValidateVoucherInVoucherList(VoucherData){
    console.log("=========================================");
    console.log("------ANDA BERADA DI STEP buyerValidateVoucherInVoucherList-----");
    console.log("=========================================");

    await this.page.waitForTimeout(1000); 

    const count = await this.page.locator(this.voucher_name_in_voucher_list).count();
    console.log("Total seluruh voucher di catalog voucher list : ", count) //total voucher yang sudah diclaim untuk katalog tersebut
   
    const voucherNames = [];
    for (let a = 0; a < count; a++) 
    {
        const text =  await this.page.locator(this.voucher_name_in_voucher_list).nth(a).textContent();
        voucherNames.push(text);
    }

    const voucherCount = {};
    //Menghitung kemunculan setiap voucher
    voucherNames.forEach(voucher => {
        if (!voucherCount[voucher]) {
            voucherCount[voucher] = 1;
        } else {
            voucherCount[voucher] += 1;
        }
    });

    console.log("Jumlah setiap voucher: ", voucherCount);
    VoucherData.voucher_count_in_list = voucherCount;
    return voucherCount;
}

async buyerCheckTotalVoucherDigunakan(VoucherData){
    var total_voucher_digunakan = await this.page.textContent(this.total_voucher_digunakan);
    var total_voucher_digunakan_int = parseInt(total_voucher_digunakan.replace(/\D/g, ""));
    console.log("Total voucher digunakan di entry point loyalty: ", total_voucher_digunakan_int); //total seluruh voucher yang bisa digunakan di loyalty page
    VoucherData.total_voucher_digunakan = total_voucher_digunakan_int
}

async goToPromosiMelakaDashboard(promotion_menu_url) {
    await this.page.waitForTimeout(1000); 
    console.log('Promotion url = '+promotion_menu_url.url)
    await this.page.goto(promotion_menu_url.url, {timeout:60000});
    await this.page.waitForTimeout(1000); 

    console.log(`----------- Successfully open URL-------------`);
}

async buyerValidatePromoOngkirNotAvailable(){
    await this.page.locator(this.promotion_melaka_catalog_buyer_disc_promo_modal);
    const promosi_ongkir = this.page.locator(this.promotion_name_promosi_ongkir);
    await expect(promosi_ongkir).not.toBeVisible();
    console.log("---Promo Ongkir is not available in catalog---");
}

async buyerClickCekKeranjangBtn(){
    await this.page.click(this.promotion_melaka_catalog_buyer_cek_keranjang_btn)
    await this.page.waitForTimeout(1000); 
}

async buyerValidatePromoOngkirAppliedInPopup(){
    await this.page.textContent(this.promotion_shipping_applied);
    console.log("---Promo Ongkir has been applied in popup---")
}

async buyerClickOnCloseBtnInPromotionListModal(){
    await this.page.click(this.promotion_list_modal_close_btn)
    await this.page.waitForTimeout(1000); 
}

async buyerGoToLoginPage(){
    await this.page.click(this.entry_point_login_b2c)
    await this.page.waitForTimeout(2000); 
}

async verifyB2cCatalog(catalog_data, account, ProductData){
    await this.page.waitForTimeout(2000);
    console.log("--------User Sees B2C Catalog--------")
    await this.page.isVisible(this.point_loyalty_user);

    const catalogName = await this.page.locator(this.promotion_melaka_catalog_buyer_catalog_name_text);
    await expect(catalogName).toHaveText(catalog_data.catalog_name);
    console.log("B2C Catalog Name = " + catalog_data.catalog_name)

    const productName = await this.page.locator(this.promotion_melaka_catalog_buyer_list_product_name_text).allTextContents();
    expect(productName).toContain(ProductData.product_name1);
    console.log("Product Name = " + productName)

    const userName = this.page.locator(this.user_name);
    await expect(userName).toHaveText(account.user_name);
    console.log("User Name = " + account.user_name)
}

async verifyB2bCatalog(catalog_data, ProductData){
    await this.page.waitForTimeout(2000);
    console.log("--------User Sees B2B Catalog--------")
    await this.page.isVisible(this.promotion_melaka_catalog_buyer_salesperson_login_button);

    const catalogName = await this.page.locator(this.promotion_melaka_catalog_buyer_catalog_name_text);
    await expect(catalogName).toHaveText(catalog_data.catalog_name);
    console.log("B2B Catalog Name = " + catalog_data.catalog_name)

    const productName = await this.page.locator(this.b2b_product_name_list).allTextContents();
    expect(productName).toContain(ProductData.product_name1);
    console.log("Product Name = " + productName)
}

async buyerClickKeluarButton(){
    console.log("=========================================");
    console.log("------ANDA BERADA DI STEP buyerClickKeluarButton-----");
    console.log("=========================================");

    await this.page.click(this.keluar_akun_button)
    await this.page.waitForTimeout(3000); 
    console.log("Klik tombol Keluar");
}

async validatePromoAllProductsAppliedOnCatalog(promotion_data) {
    console.log("=========================================");
    console.log("------ANDA BERADA DI STEP validatePromoAllProductsAppliedOnCatalog-----");
    console.log("=========================================");

    const productsLocator = this.page.locator(this.catalog_product_item);

    //Scrolling to the bottom to load all products
    await this.page.evaluate(async () => {
        await new Promise((resolve) => {
            const distance = window.innerHeight;
            const delay = 300;
            const timer = setInterval(() => {
                const scrollPosition = window.scrollY + window.innerHeight;
                const bottom = document.body.scrollHeight;
                window.scrollBy(0, distance);
                if (scrollPosition >= bottom) {
                    clearInterval(timer);
                    resolve();
                }
            }, delay);
        });
    });
    await this.page.waitForTimeout(1000);

    //Ambil semua produk
    const count = await productsLocator.count();
    console.log(`Total produk: ${count}`);

    for (let i = 0; i < count; i++) {
    const product = productsLocator.nth(i);
    const promoBadge = product.locator(this.promotion_all_products_applied); //lokasi promo pada produk di catalog

    const isVisible = await promoBadge.isVisible();
    if (!isVisible) {
        throw new Error(`Promo tidak tampil di produk ke ${i + 1}`);
    }

    console.log(`Promo tampil di produk ke ${i + 1}`);

    const hargaCoretText = await product.locator(this.promotion_melaka_catalog_buyer_strike_price_text).innerText();
    const hargaCoret_int = parseInt (hargaCoretText.replace(/\D/g, ""));
    console.log(`Harga Coret: ${hargaCoret_int}`);

    const hargaSetelahPromo = await product.locator(this.promotion_melaka_catalog_buyer_list_product_price_text).innerText();
    const hargaSetelahPromo_int = parseInt (hargaSetelahPromo.replace(/\D/g, ""));
    console.log(`Harga Setelah Promo: ${hargaSetelahPromo_int}`);

    // Validasi berdasarkan tipe promo
    if (promotion_data.nominal) {
        const nominalPromo = parseInt(promotion_data.nominal.replace(/[^0-9]/g, ""));
        console.log(`Nominal Promo: ${nominalPromo}`);
        // Hitung dan validasi harga setelah promo
        const expectedHargaSetelahPromo = hargaCoret_int - nominalPromo;
        console.log(`Expected Harga Setelah Promo: ${expectedHargaSetelahPromo}`);
        console.log(`Actual Harga Setelah Promo: ${hargaSetelahPromo_int}`);
        expect(hargaSetelahPromo_int).toBe(expectedHargaSetelahPromo);

        // Hitung dan validasi persen promo (using helper)
        const calculatedPercent = calculateDiscountPercentage(nominalPromo, hargaCoret_int);

        console.log(`Promo Percentage: ${calculatedPercent}%`);
        const badgeText = await promoBadge.innerText();
        const badgePercent = parseInt(badgeText.replace(/[^0-9]/g, ""));
        expect(badgePercent).toBe(calculatedPercent);

        console.log(`Produk ke ${i + 1}: nominal promo valid ${calculatedPercent}%`);
    } else if (promotion_data.percent) {
        const percentPromo = parseInt(promotion_data.percent.replace(/[^0-9]/g, ""), 10);
        const badgeText = await promoBadge.innerText();
        const badgePercent = parseInt(badgeText.replace(/[^0-9]/g, ""));
        expect(badgePercent).toBe(percentPromo);

        //Hitung harga setelah promo dengan rounding (using helper)
        const finalDiscountAmount = calculateDiscountAmount(hargaCoret_int, percentPromo);

        const expectedHargaSetelahPromo = hargaCoret_int - finalDiscountAmount;
        expect(hargaSetelahPromo_int).toBe(expectedHargaSetelahPromo);

        console.log(`Produk ke ${i + 1}: persen promo valid ${percentPromo}%`);
    }
}
    console.log(`Semua produk memiliki promo dan perhitungan yang valid`);
}

async salesApplyCustomOrderDiscountNominal(OrderData){
    console.log("=========================================");
    console.log("------ANDA BERADA DI STEP salesApplyCustomOrderDiscountNominal-----");
    console.log("=========================================");

    //get total payment before discount
    const total_payment_before_discount_text = await this.page.textContent(this.promotion_melaka_catalog_buyer_total_price_text);
    const total_payment_before_discount_int = parseInt(total_payment_before_discount_text.replace(/\D/g, ""));
    console.log("Total payment before discount: "+ total_payment_before_discount_int)

    await this.page.click(this.tambah_diskon_order_button)
    await this.page.waitForTimeout(500); 
    await this.page.click(this.diskon_order_nominal_radio_button)

    await this.page.fill(this.custom_order_discount_field, OrderData.order_discount_nominal_value.toString())
    await this.page.fill(this.order_discount_note_field, 'custom order automation')

    await this.page.click(this.custom_order_discount_simpan_button)
    await this.page.waitForTimeout(1000); 

    //Validate discount applied
    const discount_value_text = await this.page.textContent(this.order_discount_value_text);
    const discount_value_int = parseInt(discount_value_text.replace(/\D/g, ""));
    expect(discount_value_int).toEqual(OrderData.order_discount_nominal_value)
    console.log("Custom order discount nominal applied: "+ discount_value_int)

    //Validate total payment after discount
    const total_payment_after_discount_text = await this.page.textContent(this.promotion_melaka_catalog_buyer_total_price_text);
    const total_payment_after_discount_int = parseInt(total_payment_after_discount_text.replace(/\D/g, ""));
    const expected_total_after_discount = total_payment_before_discount_int - discount_value_int
    expect(total_payment_after_discount_int).toEqual(expected_total_after_discount)
    console.log("Total payment after discount: "+ total_payment_after_discount_int)
}

async salesApplyCustomOrderDiscountPercentage(OrderData){
    console.log("=========================================");
    console.log("------ANDA BERADA DI STEP salesApplyCustomOrderDiscountPercentage-----");
    console.log("=========================================");

    //get total payment before discount
    const total_payment_before_discount_text = await this.page.textContent(this.promotion_melaka_catalog_buyer_total_price_text);
    const total_payment_before_discount_int = parseInt(total_payment_before_discount_text.replace(/\D/g, ""));
    console.log("Total payment before discount: "+ total_payment_before_discount_int)

    await this.page.click(this.tambah_diskon_order_button)
    await this.page.waitForTimeout(500); 
    await this.page.click(this.diskon_order_percent_radio_button)

    await this.page.fill(this.custom_order_discount_field, OrderData.order_discount_percentage_value.toString())
    await this.page.fill(this.order_discount_note_field, "custom order automation")

    await this.page.click(this.custom_order_discount_simpan_button)
    await this.page.waitForTimeout(1000);

    //Validate discount applied
    const discount_value_text = await this.page.textContent(this.order_discount_value_text);
    const discount_value_int = parseInt(discount_value_text.replace(/\D/g, ""));
    expect(discount_value_int).toEqual(OrderData.order_discount_percentage_value)
    console.log("Custom order discount percentage applied: "+ discount_value_int + "%")

    //Calculate expected discount value with custom rounding (using helper)
    const order_discount_amount_after_calculation_percentage = calculateDiscountAmount(total_payment_before_discount_int, OrderData.order_discount_percentage_value);
    
    OrderData.order_discount_amount_after_calculation_percentage = order_discount_amount_after_calculation_percentage //for validation in checkout, OMS, and sales apps
    console.log("Expected discount value: "+ order_discount_amount_after_calculation_percentage)

    //Validate total payment after discount
    const total_payment_after_discount_text = await this.page.textContent(this.promotion_melaka_catalog_buyer_total_price_text);
    const total_payment_after_discount_int = parseInt(total_payment_after_discount_text.replace(/\D/g, ""));
    const expected_total_after_discount = total_payment_before_discount_int - order_discount_amount_after_calculation_percentage
    expect(total_payment_after_discount_int).toEqual(expected_total_after_discount)
    console.log("Total payment after discount: "+ total_payment_after_discount_int)

    //Validate harga coret
    const harga_coret_text = await this.page.textContent(this.harga_coret_total_payment_after_discount);
    const harga_coret_int = parseInt(harga_coret_text.replace(/\D/g, ""));
    expect(harga_coret_int).toEqual(total_payment_before_discount_int)
    console.log("Harga coret displayed: "+ harga_coret_int)
}

async salesValidateConfirmationPopUpCustomDiscount(){
    console.log("=========================================");
    console.log("------ANDA BERADA DI STEP salesValidateConfirmationPopUpCustomDiscount-----");
    console.log("=========================================");

    await this.page.waitForSelector(this.custom_order_discount_confirmation_popup,{timeout:10000});
    await this.page.click(this.lanjutkan_button_on_custom_discount_confirmation_popup)
    await this.page.waitForTimeout(2000);
}

async salesApplyCustomDiscountNominalFirstProduct(OrderData){
    console.log("=========================================");
    console.log("------ANDA BERADA DI STEP salesApplyCustomDiscountNominalFirstProduct-----");
    console.log("=========================================");

    const nominalDiscount = OrderData.custom_product_discount_nominal1;

    await this.page.waitForTimeout(1000);
    var firstProductContainer = await this.page.textContent(this.container_product_cart+">> nth=0")
    console.log(firstProductContainer)

    const containerElements = await this.page.$$(this.container_product_cart+">> nth=0");
    for (const container of containerElements) {
        const testIdElements = await container.$$('[data-testid]');
        const testIdValues = {}
        for (const element of testIdElements) {
            const testId = await element.getAttribute('data-testid');
            const value = await element.textContent();
            testIdValues[`[data-testid="${testId}"]`] = value;
        }
        console.log(testIdValues)

        // ===============================
        // 1. Determine base price before discount
        // ===============================
        let basePriceBeforeDiscount;

        //product name
    
        if (testIdValues.hasOwnProperty(this.product_promo_percentage)) {
            console.log("First product memiliki product promotion");
            const hargaCoretText = testIdValues[this.harga_coret_product]
            basePriceBeforeDiscount = parseInt(hargaCoretText.replace(/\D/g, ""));
            console.log("Base price before discount (harga coret):", basePriceBeforeDiscount);
        } else {
            console.log("First product tidak memiliki product promotion");
            const productPriceText = testIdValues[this.product_price];
            basePriceBeforeDiscount = parseInt(productPriceText.replace(/\D/g, ""));
            console.log("Base price before discount (normal price):", basePriceBeforeDiscount);
        }

        // ===============================
        // 2. Apply custom nominal discount
        // ===============================
        await this.page.click(`${this.custom_product_discount_button} >> nth=0`);
        await this.page.waitForTimeout(500);

        await this.page.click(this.custom_discount_product_nominal_radio_button);
        await this.page.fill(this.custom_product_discount_field, nominalDiscount.toString());
        await this.page.fill(this.custom_product_discount_note_field, 'diskon produk automation');
        await this.page.click(this.custom_product_discount_simpan_button);

        await this.page.waitForTimeout(1000);

        // ===============================
        // 3. Get value after discount
        // ===============================
        const productPriceAfterDiscountText = await this.page.textContent(this.product_price + " >> nth=0");
        const productPriceAfterDiscount = parseInt(productPriceAfterDiscountText.replace(/\D/g, ""));

        const hargaCoretAfterDiscountText = await this.page.textContent(this.harga_coret_product + " >> nth=0");
        const hargaCoretAfterDiscount = parseInt(hargaCoretAfterDiscountText.replace(/\D/g, ""));

        console.log("price after discount:", productPriceAfterDiscount);
        console.log("harga coret after discount:", hargaCoretAfterDiscount);

        // ===============================
        // 4. Validation – price after discount
        // ===============================
        const expectedPriceAfterDiscount = basePriceBeforeDiscount - nominalDiscount;

        expect(productPriceAfterDiscount).toEqual(expectedPriceAfterDiscount);
        console.log("Expected price after discount:", expectedPriceAfterDiscount);

        // ===============================
        // 5. Validation – promo percentage (using helper)
        // ===============================
        const expectedPercentageAfterDiscount = calculateDiscountPercentage(nominalDiscount, basePriceBeforeDiscount);

        const promoBadgeText = await this.page.textContent(this.product_promo_percentage + " >> nth=0");
        const promoBadgePercentage = parseInt(promoBadgeText.replace(/\D/g, ""));

        expect(promoBadgePercentage).toEqual(expectedPercentageAfterDiscount);

        console.log("Expected promo badge:", expectedPercentageAfterDiscount + "%");
        console.log("Actual promo badge:", promoBadgePercentage + "%");
    }
}

async salesApplyCustomDiscountNominalSecondProduct(OrderData){
    console.log("=========================================");
    console.log("------ANDA BERADA DI STEP salesApplyCustomDiscountNominalSecondProduct-----");
    console.log("=========================================");


    const nominalDiscount = OrderData.custom_product_discount_nominal2;
    
    await this.page.waitForTimeout(1000);
    var secondProductContainer = await this.page.textContent(this.container_product_cart+">> nth=1")
    console.log(secondProductContainer)

    const containerElements = await this.page.$$(this.container_product_cart+">> nth=1");
    for (const container of containerElements) {
        const testIdElements = await container.$$('[data-testid]');
        const testIdValues = {}
        for (const element of testIdElements) {
            const testId = await element.getAttribute('data-testid');
            const value = await element.textContent();
            testIdValues[`[data-testid="${testId}"]`] = value;
        }
        console.log(testIdValues)

        // ===============================
        // 1. Determine base price before discount
        // ===============================
        let basePriceBeforeDiscount;

        //product name
    
        if (testIdValues.hasOwnProperty(this.product_promo_percentage)) {
            console.log("Second product memiliki product promotion");
            const hargaCoretText = testIdValues[this.harga_coret_product]
            basePriceBeforeDiscount = parseInt(hargaCoretText.replace(/\D/g, ""));
            console.log("Base price before discount (harga coret):", basePriceBeforeDiscount);
        } else {
            console.log("Second product tidak memiliki product promotion");
            const productPriceText = testIdValues[this.product_price];
            basePriceBeforeDiscount = parseInt(productPriceText.replace(/\D/g, ""));
            console.log("Base price before discount (normal price):", basePriceBeforeDiscount);
        }

        // ===============================
        // 2. Apply custom nominal discount
        // ===============================
        await this.page.click(`${this.custom_product_discount_button} >> nth=1`);
        await this.page.waitForTimeout(500);

        await this.page.click(this.custom_discount_product_nominal_radio_button);
        await this.page.fill(this.custom_product_discount_field, nominalDiscount.toString());
        await this.page.fill(this.custom_product_discount_note_field, 'diskon produk automation');
        await this.page.click(this.custom_product_discount_simpan_button);

        await this.page.waitForTimeout(1000);

        // ===============================
        // 3. Get value after discount
        // ===============================
        const productPriceAfterDiscountText = await this.page.textContent(this.product_price + " >> nth=1");
        const productPriceAfterDiscount = parseInt(productPriceAfterDiscountText.replace(/\D/g, ""));

        const hargaCoretAfterDiscountText = await this.page.textContent(this.harga_coret_product + " >> nth=1");
        const hargaCoretAfterDiscount = parseInt(hargaCoretAfterDiscountText.replace(/\D/g, ""));

        console.log("price after discount:", productPriceAfterDiscount);
        console.log("harga coret after discount:", hargaCoretAfterDiscount);

        // ===============================
        // 4. Validation – price after discount
        // ===============================
        const expectedPriceAfterDiscount = basePriceBeforeDiscount - nominalDiscount;

        expect(productPriceAfterDiscount).toEqual(expectedPriceAfterDiscount);
        console.log("Expected price after discount:", expectedPriceAfterDiscount);

        // ===============================
        // 5. Validation – promo percentage (using helper)
        // ===============================
        const expectedPercentageAfterDiscount = calculateDiscountPercentage(nominalDiscount, basePriceBeforeDiscount);

        const promoBadgeText = await this.page.textContent(this.product_promo_percentage + " >> nth=1");
        const promoBadgePercentage = parseInt(promoBadgeText.replace(/\D/g, ""));

        expect(promoBadgePercentage).toEqual(expectedPercentageAfterDiscount);

        console.log("Expected promo badge:", expectedPercentageAfterDiscount + "%");
        console.log("Actual promo badge:", promoBadgePercentage + "%");
    }
}

async salesApplyCustomDiscountPercentageFirstProduct(OrderData){
    console.log("=========================================");
    console.log("------ANDA BERADA DI STEP salesApplyCustomDiscountPercentageFirstProduct-----");
    console.log("=========================================");

    const percentageDiscount = OrderData.custom_product_discount_percentage1;
    console.log("Diskon : ", percentageDiscount,"%")
    
    var firstProductContainer = await this.page.textContent(this.container_product_cart+">> nth=0")
    console.log(firstProductContainer)

    const containerElements = await this.page.$$(this.container_product_cart+">> nth=0");
    for (const container of containerElements) {
        const testIdElements = await container.$$('[data-testid]');
        const testIdValues = {}
        for (const element of testIdElements) {
            const testId = await element.getAttribute('data-testid');
            const value = await element.textContent();
            testIdValues[`[data-testid="${testId}"]`] = value;
        }
        console.log(testIdValues)

        // ===============================
        // 1. Determine base price before discount
        // ===============================
        let basePriceBeforeDiscount;

        //product name
    
        if (testIdValues.hasOwnProperty(this.product_promo_percentage)) {
            console.log("First product memiliki product promotion");
            const hargaCoretText = testIdValues[this.harga_coret_product]
            basePriceBeforeDiscount = parseInt(hargaCoretText.replace(/\D/g, ""));
            console.log("Base price before discount (harga coret):", basePriceBeforeDiscount);
        } else {
            console.log("First product tidak memiliki product promotion");
            const productPriceText = testIdValues[this.product_price];
            basePriceBeforeDiscount = parseInt(productPriceText.replace(/\D/g, ""));
            console.log("Base price before discount (normal price):", basePriceBeforeDiscount);
        }

        // ===============================
        // 2. Apply custom percentage discount
        // ===============================
        await this.page.click(`${this.custom_product_discount_button} >> nth=0`);
        await this.page.waitForTimeout(500);

        await this.page.click(this.custom_discount_product_percentage_radio_button);
        await this.page.fill(this.custom_product_discount_field, OrderData.custom_product_discount_percentage1.toString());
        await this.page.fill(this.custom_product_discount_note_field, 'diskon produk automation');
        await this.page.click(this.custom_product_discount_simpan_button);

        await this.page.waitForTimeout(1000);

        // ===============================
        // 3. Get value after discount
        // ===============================
        const productPriceAfterDiscountText = await this.page.textContent(this.product_price);
        const productPriceAfterDiscount = parseInt(productPriceAfterDiscountText.replace(/\D/g, ""));

        const hargaCoretAfterDiscountText = await this.page.textContent(this.harga_coret_product);
        const hargaCoretAfterDiscount = parseInt(hargaCoretAfterDiscountText.replace(/\D/g, ""));

        console.log("price after discount:", productPriceAfterDiscount);
        console.log("harga coret after discount:", hargaCoretAfterDiscount);

        // ===============================
        // 4. Validation – price after discount (using helper)
        // ===============================
        const discountAmount = calculateDiscountAmount(basePriceBeforeDiscount, percentageDiscount);

        console.log("Nilai potongan diskon (rupiah):", discountAmount);
        const expectedPriceAfterDiscount = basePriceBeforeDiscount - discountAmount;
        console.log("Expected price after discount:", expectedPriceAfterDiscount);

        expect(productPriceAfterDiscount).toEqual(expectedPriceAfterDiscount);
        OrderData.product_discount_amount_after_calculation_percentage_1 = discountAmount; //for validation in checkout, OMS, and sales apps

        // ===============================
        // 5. Validation – promo percentage
        // ===============================
        const promoBadgeText = await this.page.textContent(this.product_promo_percentage);
        const promoBadgePercentage = parseInt(promoBadgeText.replace(/\D/g, ""));

        expect(promoBadgePercentage).toEqual(percentageDiscount);

        console.log("Expected promo badge:", percentageDiscount + "%");
        console.log("Actual promo badge:", promoBadgePercentage + "%");
    }
}

async salesApplyCustomDiscountPercentageSecondProduct(OrderData){
    console.log("=========================================");
    console.log("------ANDA BERADA DI STEP salesApplyCustomDiscountPercentageFirstProduct-----");
    console.log("=========================================");

    const percentageDiscount = OrderData.custom_product_discount_percentage2;
    console.log("Diskon : ", percentageDiscount,"%")
    
    var secondProductContainer = await this.page.textContent(this.container_product_cart+">> nth=1")
    console.log(secondProductContainer)

    const containerElements = await this.page.$$(this.container_product_cart+">> nth=1");
    for (const container of containerElements) {
        const testIdElements = await container.$$('[data-testid]');
        const testIdValues = {}
        for (const element of testIdElements) {
            const testId = await element.getAttribute('data-testid');
            const value = await element.textContent();
            testIdValues[`[data-testid="${testId}"]`] = value;
        }
        console.log(testIdValues)

        // ===============================
        // 1. Determine base price before discount
        // ===============================
        let basePriceBeforeDiscount;

        //product name
    
        if (testIdValues.hasOwnProperty(this.product_promo_percentage)) {
            console.log("First product memiliki product promotion");
            const hargaCoretText = testIdValues[this.harga_coret_product]
            basePriceBeforeDiscount = parseInt(hargaCoretText.replace(/\D/g, ""));
            console.log("Base price before discount (harga coret):", basePriceBeforeDiscount);
        } else {
            console.log("First product tidak memiliki product promotion");
            const productPriceText = testIdValues[this.product_price];
            basePriceBeforeDiscount = parseInt(productPriceText.replace(/\D/g, ""));
            console.log("Base price before discount (normal price):", basePriceBeforeDiscount);
        }

        // ===============================
        // 2. Apply custom percentage discount
        // ===============================
        await this.page.click(`${this.custom_product_discount_button} >> nth=1`);
        await this.page.waitForTimeout(500);

        await this.page.click(this.custom_discount_product_percentage_radio_button);
        await this.page.fill(this.custom_product_discount_field, OrderData.custom_product_discount_percentage2.toString());
        await this.page.fill(this.custom_product_discount_note_field, 'diskon produk automation');
        await this.page.click(this.custom_product_discount_simpan_button);

        await this.page.waitForTimeout(1000);

        // ===============================
        // 3. Get value after discount
        // ===============================
        const productPriceAfterDiscountText = await this.page.textContent(this.product_price);
        const productPriceAfterDiscount = parseInt(productPriceAfterDiscountText.replace(/\D/g, ""));

        const hargaCoretAfterDiscountText = await this.page.textContent(this.harga_coret_product);
        const hargaCoretAfterDiscount = parseInt(hargaCoretAfterDiscountText.replace(/\D/g, ""));

        console.log("price after discount:", productPriceAfterDiscount);
        console.log("harga coret after discount:", hargaCoretAfterDiscount);

        // ===============================
        // 4. Validation – price after discount
        // ===============================
        const discountAmount = calculateDiscountAmount(basePriceBeforeDiscount, percentageDiscount);
        
        console.log("Nilai potongan diskon (rupiah):", discountAmount);
        const expectedPriceAfterDiscount = basePriceBeforeDiscount - discountAmount;
        console.log("Expected price after discount:", expectedPriceAfterDiscount);

        expect(productPriceAfterDiscount).toEqual(expectedPriceAfterDiscount);
        OrderData.product_discount_amount_after_calculation_percentage_2 = discountAmount; //for validation in checkout, OMS, and sales apps

        // ===============================
        // 5. Validation – promo percentage
        // ===============================
        const promoBadgeText = await this.page.textContent(this.product_promo_percentage);
        const promoBadgePercentage = parseInt(promoBadgeText.replace(/\D/g, ""));

        expect(promoBadgePercentage).toEqual(percentageDiscount);

        console.log("Expected promo badge:", percentageDiscount + "%");
        console.log("Actual promo badge:", promoBadgePercentage + "%");
    }
}

}
module.exports = {MelakaCatalogPromotionBuyerPage};
