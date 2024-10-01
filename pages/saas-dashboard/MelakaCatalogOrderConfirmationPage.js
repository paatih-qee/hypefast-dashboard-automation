const { expect } = require("@playwright/test");
const { x64 } = require("crypto-js");

class MelakaCatalogOrderConfirmationPage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    // Locators

    this.product_name_in_cart = '[data-testid="catalog-melaka-promotion_buyer_checkout__product_name"]'
    this.product_variant_name_in_cart = '[data-testid="catalog-melaka-promotion_buyer_checkout__variant_name"]'
    this.price_and_qtt_product_in_checkout = '[data-testid="catalog-melaka-promotion_buyer_checkout__product_priceqty"]'
    this.total_price_per_product_in_atc = '[data-testid="catalog-melaka-promotion_buyer_checkout__product__subtotal-item"]'
    this.original_price_per_product_in_atc ='[data-testid="catalog-melaka-promotion_buyer_checkout__product__original-price"]'

    this.Subtotal_Harga_Produk = '[data-testid="catalog-melaka-promotion_buyer_checkout__product_subtotal_order"]'
    this.total_pembayaran = '[data-testid="catalog-melaka-promotion_buyer_checkout__total_payment"]'
    this.biaya_layanan = '[data-testid="catalog-melaka-promotion_buyer_checkout__service_fee"]'
    this.ongkos_kirim = '[data-testid="catalog-melaka-promotion_buyer_checkout__shipping_fee"]'
    this.total_pembayaran_footer = '[data-testid="__text__total-price"]'

    this.nama_penerima_field = '[data-testid="catalog-melaka-promotion__field__recipient-name"]'
    this.phone_number_field = 'xpath=/html/body/div/div/div[2]/div[1]/div/div/div[3]/div[1]/div/div[1]/div[2]/div[2]/div/div[1]/input'
    this.email_field = 'xpath=/html/body/div/div/div[2]/div[1]/div/div/div[3]/div[1]/div/div[1]/div[2]/div[3]/div/input'
    this.check_box_email_samadengan_sels = '[data-testid="catalog-melaka-promotion__checkbox-sales-person"]'
    this.sels_name = 'xpath=/html/body/div/div/div[2]/div[1]/div/div/div[3]/div[1]/div/div[1]/div[2]/div[5]/button/div/div/input'
    this.sels_name_search_field = '[data-testid="undefined__search__field"]'
    this.sels_result_search = 'xpath=/html/body/div/div/div[2]/div[1]/div/div/div[3]/div[1]/div/div[1]/div[2]/div[6]/ul/div/div[3]/li'
    this.informasi_pesanan_field = 'xpath=/html/body/div/div/div[2]/div[1]/div/div/div[3]/div[1]/div/div[3]/div[2]/div/div/textarea'

    this.checkout_button = '[data-testid="__button__checkout"]'

    this.title_page = '[data-testid="__confirmation-stepper__step-1"]'

    this.sels_field = 'xpath=/html/body/div/div/div[2]/div[1]/div/div/div[3]/div[1]/div/div[1]/div[2]/div[4]/button/div/div/span'
    this.search_field_sels_droplist = '[data-testid="catalog-melaka-promotion__field__salesperson-name__search__field"]'
    this.search_sels_result = 'xpath=/html/body/div/div/div[2]/div[1]/div/div/div[3]/div[1]/div/div[1]/div[2]/div[5]/ul/div/div[3]/li/div[1]/span/span'

    this.alamat_field = '[data-testid="catalog-melaka-promotion__field__recipient-address"]'
    this.profinsi_field = 'xpath=/html/body/div/div/div[2]/div[1]/div/div/div[3]/div[1]/div/div[2]/div[2]/div[2]/button/div/div/input'
    this.search_field_profinsi = '[data-testid="catalog-melaka-promotion__field__recipient-province__search__field"]'
    this.search_result_profinsi = 'xpath=/html/body/div/div/div[2]/div[1]/div/div/div[3]/div[1]/div/div[2]/div[2]/div[3]/ul/div/div[3]/li'
    this.kota_field = '[data-testid="catalog-melaka-promotion__field__recipient-city"]'
    this.search_field_kota = '[data-testid="undefined__search__field"]'
    this.search_result_kota = 'xpath=/html/body/div/div/div[2]/div[1]/div/div/div[3]/div[1]/div/div[2]/div[2]/div[4]/ul/div/div[3]/li'
    this.kode_post = '[data-testid="catalog-melaka-promotion__field__recipient-zip-code"]'
    this.first_list_post_code = 'xpath=/html/body/div/div/div[2]/div[1]/div/div/div[3]/div[1]/div/div[2]/div[2]/div[6]/ul/div/div[3]/li[1]/div[1]/span'
    this.informasi_pesanan_field = '[data-testid="catalog-melaka-promotion__field__order-notes"]'
    this.kecamatan_fielf = '[data-testid="catalog-melaka-promotion__field__recipient-subdistrict"]'
    this.search_result_kecamatan = 'xpath=/html/body/div/div/div[2]/div[1]/div/div/div[3]/div[1]/div/div[2]/div[2]/div[5]/ul/div/div[3]/li[1]/div[1]/span/span/span'
    this.result_post_code = 'xpath=/html/body/div/div/div[2]/div[1]/div/div/div[3]/div[1]/div/div[2]/div[2]/div[6]/ul/div/div[3]/li[1]/div[1]/span'

}

async buyerValidatePrice(ProductData){
    await this.page.waitForTimeout(1000); 

    var product_name1 = await this.page.textContent(this.product_name_in_cart+">> nth=0");
    var product_name2 = await this.page.textContent(this.product_name_in_cart+">> nth=1");
    
    var total_price_per_product_in_atc_product_1= await this.page.textContent(this.total_price_per_product_in_atc+">> nth=0");
    var total_price_per_product_in_atc_product_1_int = parseInt(total_price_per_product_in_atc_product_1.replace(/\D/g, ""));

    var total_price_per_product_in_atc_product_2= await this.page.textContent(this.original_price_per_product_in_atc);
    var total_price_per_product_in_atc_product_2_int = parseInt(total_price_per_product_in_atc_product_2.replace(/\D/g, ""));

    console.log('Produk 1 : ' + product_name1 )
    console.log('Produk 2 : ' + product_name2 )
    console.log('Harga Produk 1 : ' + total_price_per_product_in_atc_product_1_int )
    console.log('Harga Produk 2 : ' + total_price_per_product_in_atc_product_2_int )

    var Subtotal_Harga_Produk= await this.page.textContent(this.Subtotal_Harga_Produk);
    var Subtotal_Harga_Produk_int = parseInt(Subtotal_Harga_Produk.replace(/\D/g, ""));
    console.log('Sub Total Harga : ' + Subtotal_Harga_Produk_int )

    ProductData.base_price_product_1 = total_price_per_product_in_atc_product_1_int
    ProductData.base_price_product_2 = total_price_per_product_in_atc_product_2_int

}

async buyerInputCustomerData(CustomerData){
    await this.page.fill(this.nama_penerima_field,CustomerData.name)
    await this.page.fill(this.phone_number_field,CustomerData.no_tlp)

    await this.page.click(this.email_field)
    const textToInput = CustomerData.email;
  // Input the text one character at a time
    for (const char of textToInput) {
    await this.page.keyboard.type(char);
    }

    await this.page.click(this.sels_field)
    await this.page.fill(this.search_field_sels_droplist,CustomerData.sels_name)
    await this.page.click(this.search_sels_result)
    await this.page.waitForTimeout(1000); 

    await this.page.fill(this.alamat_field,CustomerData.addres)

    await this.page.click(this.profinsi_field)
    const inputProvinceSelector = this.search_field_profinsi;
    const textToTypeProvince = CustomerData.profinsi;
    for (const charProvince of textToTypeProvince) {
      await this.page.type(inputProvinceSelector, charProvince, { delay: 100 }); 
    }
    await this.page.waitForTimeout(1000); 
    await this.page.click(this.search_result_profinsi)
    

    //await this.page.click(this.kota_field)
    //await this.page.fill(this.search_field_kota,CustomerData.city)
    //await this.page.waitForTimeout(1500); 
    //await this.page.click(this.search_result_kota)
    
    await this.page.click(this.kota_field)
    const inputKota_fielf = this.search_field_kota;
    const textToTypeKota_fielf= CustomerData.city;
    for (const charkecamatan_fielf of textToTypeKota_fielf) {
      await this.page.type(inputKota_fielf, charkecamatan_fielf, { delay: 600 }); 
    }
    await this.page.waitForTimeout(1000); 
    await this.page.click(this.search_result_kota)

    //await this.page.click(this.kecamatan_fielf)
    //await this.page.fill(this.search_field_kota,CustomerData.kecamatan)
    //await this.page.waitForTimeout(1500); 
    //await this.page.click(this.search_result_kecamatan)

    await this.page.click(this.kecamatan_fielf)
    const inputkecamatan_fielf = this.search_field_kota;
    const textToTypekecamatan_fielf= CustomerData.kecamatan;
    for (const charkecamatan_fielf of textToTypekecamatan_fielf) {
      await this.page.type(inputkecamatan_fielf, charkecamatan_fielf, { delay: 600 }); 
    }
    await this.page.waitForTimeout(1000); 
    await this.page.click(this.search_result_kecamatan)

    //await this.page.click(this.kode_post)
    //await this.page.fill(this.sels_name_search_field,CustomerData.post_code)
    //await this.page.waitForTimeout(1500); 
    //await this.page.click(this.first_list_post_code)
    
    await this.page.click(this.kode_post)
    const inputPost_codeSelector = this.sels_name_search_field;
    const textToTypePost_code= CustomerData.post_code;
    for (const charPost_code of textToTypePost_code) {
      await this.page.type(inputPost_codeSelector, charPost_code, { delay: 600 }); 
    }
    await this.page.waitForTimeout(1000); 
    await this.page.click(this.result_post_code)

    
    await this.page.fill(this.informasi_pesanan_field,CustomerData.informasi_pesanan)
}

async buyerClickLanjutkanButton(){
    await this.page.click(this.checkout_button)
}

async selsClicklanjutkanButton(){
    await this.page.waitForTimeout(1000); 
    var title_page =  await this.page.textContent(this.title_page);
    console.log('anda berada di : ' + title_page )
    expect(title_page).toEqual('1Informasi Pesanan'); 

    await this.page.click(this.checkout_button)
    await this.page.waitForTimeout(1000); 
}

async selsInputDataCustomer(CustomerData){
    await this.page.fill(this.nama_penerima_field,CustomerData.name)
    await this.page.fill(this.phone_number_field,CustomerData.no_tlp)
    await this.page.click(this.check_box_email_samadengan_sels)

    var email_field = await this.page.inputValue(this.email_field);
    console.log('Email auto  fill : ' + email_field)
    expect(email_field).toEqual(CustomerData.email); 
    await this.page.click(this.check_box_email_samadengan_sels)

    await this.page.click(this.email_field)
    const textToInput = CustomerData.email;
  // Input the text one character at a time
    for (const char of textToInput) {
    await this.page.keyboard.type(char);
  }

    
    var nama_sels = await this.page.inputValue(this.sels_name);
    console.log('sels name : ' + nama_sels)
    expect(nama_sels).toEqual(CustomerData.sels_name); 

    await this.page.fill(this.informasi_pesanan_field,CustomerData.informasi_pesanan)
}


async selsValidatePrice(DiscountPrice,ProductData){
    await this.page.waitForTimeout(1000); 

    var product_name1 = await this.page.textContent(this.product_name_in_cart+">> nth=0");
    console.log('nama prodak pertama = ' + product_name1)
    try {
        var product_variant1_name_in_cart = await this.page.textContent(this.product_variant_name_in_cart+">> nth=0")
        console.log('nama prodak varian pertama = ' + product_variant1_name_in_cart)
      } catch (error) {
        console.log('GAPUNYA VARIAN');
      }

    var product_name2 = await this.page.textContent(this.product_name_in_cart+">> nth=1");
    console.log('nama prodak kedua = ' + product_name2)
    try {
        var product_variant2_name_in_cart = await this.page.textContent(this.product_variant_name_in_cart+">> nth=1")
        console.log('nama prodak varian kedua = ' + product_variant2_name_in_cart)
      } catch (error) {
        console.log('GAPUNYA VARIAN');
      }
    
    var total_price_per_product_in_atc_product_1= await this.page.textContent(this.total_price_per_product_in_atc+">> nth=0");
    var total_price_per_product_in_atc_product_1_int = parseInt(total_price_per_product_in_atc_product_1.replace(/\D/g, ""));
    console.log('harga pertama = ' + total_price_per_product_in_atc_product_1)

    var total_price_per_product_in_atc_product_2= await this.page.textContent(this.total_price_per_product_in_atc+">> nth=1");
    var total_price_per_product_in_atc_product_2_int = parseInt(total_price_per_product_in_atc_product_2.replace(/\D/g, ""));
    console.log('harga kedua = ' + total_price_per_product_in_atc_product_2)

    var discount1_int = parseInt(DiscountPrice.discount1);
    console.log('diskon pertama = ' + discount1_int)
    var discount2_int = parseInt(DiscountPrice.discount2);
    console.log('diskon kedua = ' + discount2_int)


    var Subtotal_Harga_Produk = await this.page.textContent(this.Subtotal_Harga_Produk);
    var Subtotal_Harga_Produk_int = parseInt(Subtotal_Harga_Produk.replace(/\D/g, ""));
    console.log('Subtotal Harga produk= ' + Subtotal_Harga_Produk_int)

    var total_pembayaran = await this.page.textContent(this.total_pembayaran);
    var total_pembayaran_int = parseInt(total_pembayaran.replace(/\D/g, ""));
    console.log('total pembayaran = ' + total_pembayaran_int)

    var total_pembayaran_footer = await this.page.textContent(this.total_pembayaran_footer);
    var total_pembayaran_footer_int = parseInt(total_pembayaran_footer.replace(/\D/g, ""));
    console.log('total pembayaran di footer = ' + total_pembayaran_footer_int)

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



}
module.exports = {MelakaCatalogOrderConfirmationPage};
