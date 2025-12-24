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
    this.product_original_price = '[data-testid="catalog-buyer-order-tracking__products-original-price__text"]'
    this.promotion_name = '[data-testid="catalog-buyer-order-tracking__promotion-name__text"]'
    this.promotion_ammount = '[data-testid="catalog-buyer-order-tracking__promotion-price__text"]'
    this.total_price_product = '[data-testid="catalog-buyer-order-tracking__products-total-price__text"]'
    this.catatan_pembeli = '[data-testid="catalog-buyer-order-tracking__notes__value__text"]'
    this.order_product_container = '[data-testid="catalog-buyer-order-tracking__container"]'
    this.order_product2_container = 'xpath=/html/body/div/div/div[3]/div[2]/div[1]/div[5]/div[2]/div[1]/div[2]'
    this.varian_name_product = '[data-testid="catalog-buyer-order-tracking__products-variant-name__text"]'
    this.awb_number = '[data-testid="catalog-buyer-order-tracking__text__delivery-provider__awb-value"]'
    this.shipping_partner = '[data-testid="catalog-buyer-order-tracking__text__delivery-provider__provider-value"]'
    this.voucher_product_amount = '[data-testid="catalog-buyer-order-tracking__voucher-price__text"]'
    this.voucher_product_code = '[data-testid="catalog-buyer-order-tracking__voucher-name__text"]'
    this.buat_pesanan_baru_btn = 'xpath=//button/span[text()="Buat Pesanan Baru"]'
    this.harga_setelah_diubah_sales = '[data-testid="catalog-buyer-order-tracking__products-price__text"]'
    this.harga_coret_product = '[data-testid="catalog-buyer-order-tracking__products-original-price__text"]'
    this.ongkos_kirim = '[data-testid="catalog-buyer-order-tracking__delivery-fee-amount__text"]'
    this.order_promotion_amount = '[data-testid="catalog-buyer-order-tracking__promotion-amount__text"]'
    this.order_voucher_amount = '[data-testid="catalog-buyer-order-tracking__voucher-amount__text"]'
}

async BuyyerValidateAWB(OrderData){
    console.log("")
    console.log(" --------------- ada ada di step : BuyyerValidateAWB -----------------")
    console.log("")

    await this.page.waitForTimeout(2000); 
    var awb = await this.page.textContent(this.awb_number);
    var shipping_partner = await this.page.textContent(this.shipping_partner);

    expect(shipping_partner).toEqual(OrderData.courier); 

    OrderData.awb = awb
    console.log(awb)
    console.log(shipping_partner)
    
}

async BuyerValidateFirstDetailOrderInSucessPage(ProductData, OrderData, priceUpdate){
    console.log("")
    console.log(ProductData.discount_perproduct1)
    console.log(ProductData.discount_perproduct2)

    console.log(" --------------- ada ada di step : BuyerValidateFirstDetailOrderInSucessPage -----------------")
    console.log(" --------------- PRODAK PERTAMA -----------------")

    var containerElements = await this.page.$$(this.order_product_container+">> nth=0");
    if (containerElements.length === 0) 
    {
        console.log('No container elements found');
    } 
    else {
        for (var container of containerElements) 
        {
            var testIdElements = await container.$$('[data-testid]');
            var testIdValues = {};
            for (var element of testIdElements) 
            {
                var testId = await element.getAttribute('data-testid');
                var value = await element.textContent();
                testIdValues[`[data-testid="${testId}"]`] = value;
            }
            console.log(testIdValues);
        }
    }
    if (testIdValues.hasOwnProperty(this.product_list_detail_pesanan)) {
        const product_list_detail_pesanan = testIdValues[this.product_list_detail_pesanan]
        console.log("NAMA product_list_detail_pesanan :", product_list_detail_pesanan);

        let product_list_detail_pesanan_ = product_list_detail_pesanan
        .replace(/\s+/g, '')      // Remove all spaces
        .replace(' - ', '-')

        let product_name1 = ProductData.product_name1
        .replace(/\s+/g, '')      // Remove all spaces
        .replace(' - ', '-')

        expect(product_list_detail_pesanan_).toEqual(product_name1);

    } else {
        console.log("NAMA product_list_detail_pesanan tidak ditemukan.");
    }

    if (testIdValues.hasOwnProperty(this.varian_name_product)) {
        const varian_name_product = testIdValues[this.varian_name_product]
        console.log("NAMA varian_name_product :", varian_name_product);
        expect(varian_name_product).toEqual(ProductData.varian_product_name1);
    } else {
        console.log("NAMA varian_name_product tidak ditemukan.");
    }
    
    if (testIdValues.hasOwnProperty(this.product_qtt_list_detail_pesanan)) {
        const product_qtt_list_detail_pesanan = testIdValues[this.product_qtt_list_detail_pesanan]
        var product_qtt_list_detail_pesanan_int = parseInt(product_qtt_list_detail_pesanan.replace(/\D/g, ""));
        console.log("product_qtt_list_detail_pesanan_int :", product_qtt_list_detail_pesanan_int);
        expect(product_qtt_list_detail_pesanan_int).toEqual(parseInt(ProductData.quantity1));

    } else {
        console.log("product_qtt_list_detail_pesanan_int tidak ditemukan.");
    }
    
    if (testIdValues.hasOwnProperty(this.product_original_price)) {
        const product_original_price = testIdValues[this.product_original_price]
        var product_original_price_int = parseInt(product_original_price.replace(/\D/g, ""));
        console.log("product_original_price_int :", product_original_price_int);
        expect(product_original_price_int).toEqual(ProductData.base_price_product_1); 
    } else {
        console.log("product_original_price_int tidak ditemukan.");
    }
    
    if (testIdValues.hasOwnProperty(this.promotion_name)) {
        const promotion_name = testIdValues[this.promotion_name]
        console.log("promotion_name :", promotion_name);
    } else {
        console.log("promotion_name tidak ditemukan.");
    }

    if (testIdValues.hasOwnProperty(this.promotion_ammount)) {
        const promotion_ammount = testIdValues[this.promotion_ammount]
        var promotion_ammount_int = parseInt(promotion_ammount.replace(/\D/g, ""));
        console.log("promotion_ammount_int :", promotion_ammount_int);
        expect(promotion_ammount_int).toEqual(ProductData.discount_perproduct1);
    } else {
        console.log("promotion_ammount_int tidak ditemukan.");
    }

    // voucher product code dan amount
    if (testIdValues.hasOwnProperty(this.voucher_product_code)) {
        const voucher_product_code = testIdValues[this.voucher_product_code];
        console.log("voucher product code :", voucher_product_code);
        expect(voucher_product_code).toContain(OrderData.voucherCodeProduct);

        const voucher_product_amount = testIdValues[this.voucher_product_amount]
        var voucher_product_amount_int = parseInt(voucher_product_amount.replace(/\D/g, ""));

      // Jika voucher berupa percentage
      if (OrderData.voucherCodeProductAmountPercentage1 > 0) {
        console.log("voucher diskon produk amount after percentage :", voucher_product_amount_int);
        expect(voucher_product_amount_int).toEqual(OrderData.voucherProductAmountAfterPercentage1);

      } else if (OrderData.voucherCodeProductAmountNominal1 > 0) {
        // Jika voucher berupa nominal
        console.log("voucher diskon produk amount nominal :", voucher_product_amount_int);
        expect(voucher_product_amount_int).toEqual(OrderData.voucherCodeProductAmountNominal1);
      }
    } else {
      console.log("voucher diskon produk code tidak ditemukan");
      console.log("voucher diskon produk amount tidak ditemukan");
    }

    //harga coret
    const hargaSebelumDiskon = testIdValues[this.harga_coret_product];
    //karena id nya selalu ada walaupun valuenya kosong, jadi cek value ada atau tidak terlebih dahulu
    if (
        testIdValues.hasOwnProperty(this.harga_coret_product) &&
        hargaSebelumDiskon && hargaSebelumDiskon.trim() !== ""
    ) {
        var hargaSebelumDiskon_int = parseInt(hargaSebelumDiskon.replace(/\D/g, ""));
        console.log("harga coret product : ", hargaSebelumDiskon_int);
    } else {
        console.log("Produk tidak memiliki harga coret");
    }

    if (testIdValues.hasOwnProperty(this.harga_setelah_diubah_sales)) {
        const harga_setelah_diubah_sales = testIdValues[this.harga_setelah_diubah_sales]
        var harga_setelah_diubah_sales_int = parseInt(harga_setelah_diubah_sales.replace(/\D/g, ""));
        console.log("harga setelah diubah sales :", harga_setelah_diubah_sales_int);
        expect(harga_setelah_diubah_sales_int).toBe(Number(priceUpdate.product1))
      } else {
        console.log("harga tidak di ubah oleh sales person");
    }

    if (testIdValues.hasOwnProperty(this.total_price_product)){
        const total_price_product = testIdValues[this.total_price_product];
        const total_price_product_int = parseInt(total_price_product.replace(/\D/g, ""), 10);
        console.log("total_price_product_int: ", total_price_product_int);
    
        if (testIdValues.hasOwnProperty(this.harga_setelah_diubah_sales)) {
            //diubah oleh sales dan apply voucher product
            if (testIdValues.hasOwnProperty(this.voucher_product_amount)){
                const total_per_produk = harga_setelah_diubah_sales_int - voucher_product_amount_int;
                console.log("Hasil kalkulasi total_per_produk (setelah diubah sales - voucher): ", total_per_produk);
                expect(total_price_product_int).toBe(total_per_produk);
                expect(total_price_product_int).toBe(ProductData.initial_price_product1);
                console.log("Hasil kalkulasi total_per_produk (setelah diubah sales - voucher) dengan total_price_product_int sudah sesuai");
            }
            //diubah oleh sales saja
            else{
                console.log("Harga hanya diubah oleh sales dan tidak memiliki voucher/promo produk");
                expect(total_price_product_int).toBe(harga_setelah_diubah_sales_int);
                expect(harga_setelah_diubah_sales_int).toBe(ProductData.initial_price_product1);
            }
        }
    
        else if (testIdValues.hasOwnProperty(this.voucher_product_amount)) {
            //apply voucher product dan apply promo product
            if (testIdValues.hasOwnProperty(this.promotion_ammount)){
                const total_per_produk = product_original_price_int - promotion_ammount_int - voucher_product_amount_int
                console.log("Hasil kalkulasi total_per_produk (original price - promo product - voucher product): ", total_per_produk);
                expect(total_price_product_int).toBe(total_per_produk);
            } 
            //apply voucher product saja
            else{
                const total_per_produk = product_original_price_int - voucher_product_amount_int;
                console.log("Hasil kalkulasi total_per_produk (original price - voucher product): ", total_per_produk);
                
                expect(total_price_product_int).toBe(total_per_produk);
                console.log("Hasil kalkulasi total_per_produk (original price - voucher product) dengan total_price_product_int sudah sesuai");
            }
        }
        //apply promo product saja
        else if (testIdValues.hasOwnProperty(this.promotion_ammount)) {
            const total_per_produk = product_original_price_int - promotion_ammount_int;
            console.log("Hasil kalkulasi total_per_produk (original price - promotion product): ", total_per_produk);
            
            expect(total_price_product_int).toBe(total_per_produk);
            expect(total_price_product_int).toBe(ProductData.initial_price_product1);
            console.log("Hasil kalkulasi total_per_produk (original price - promotion product) dengan total_price_product_int sudah sesuai");
        }
    } else {
        console.log("total_price_product tidak ditemukan.");
    }
}

async BuyerValidateScondfDetailOrderInSucessPage(ProductData, OrderData, priceUpdate){
    console.log("")
    console.log(ProductData.discount_perproduct1)
    console.log(ProductData.discount_perproduct2)
    console.log(" --------------- ada ada di step : BuyerValidateScondfDetailOrderInSucessPage -----------------")
    console.log(" --------------- PRODAK KEDUA -----------------")
    console.log("")
    console.log(ProductData)
    console.log("")


    var containerElements = await this.page.$$(this.order_product_container+">> nth=1");
    if (containerElements.length === 0) 
    {
        console.log('No container elements found');
    } 
    else {
        for (var container of containerElements) 
        {
            var testIdElements = await container.$$('[data-testid]');
            var testIdValues = {};
            for (var element of testIdElements) 
            {
                var testId = await element.getAttribute('data-testid');
                var value = await element.textContent();
                testIdValues[`[data-testid="${testId}"]`] = value;
            }
            console.log(testIdValues);
        }
    }
    if (testIdValues.hasOwnProperty(this.product_list_detail_pesanan)) {
        const product_list_detail_pesanan = testIdValues[this.product_list_detail_pesanan]
        console.log("NAMA product_list_detail_pesanan :", product_list_detail_pesanan);

        let product_list_detail_pesanan_ = product_list_detail_pesanan
        .replace(/\s+/g, '')      // Remove all spaces
        .replace(' - ', '-')

        let product_name2 = ProductData.product_name2
        .replace(/\s+/g, '')      // Remove all spaces
        .replace(' - ', '-')

        expect(product_list_detail_pesanan_).toEqual(product_name2);
        
    } else {
        console.log("NAMA product_list_detail_pesanan tidak ditemukan.");
    }

    if (testIdValues.hasOwnProperty(this.varian_name_product)) {
        const varian_name_product = testIdValues[this.varian_name_product]
        console.log("NAMA varian_name_product :", varian_name_product);
        expect(varian_name_product).toEqual(ProductData.varian_product_name2);
    } else {
        console.log("NAMA varian_name_product tidak ditemukan.");
    }
    
    if (testIdValues.hasOwnProperty(this.product_qtt_list_detail_pesanan)) {
        const product_qtt_list_detail_pesanan = testIdValues[this.product_qtt_list_detail_pesanan]
        var product_qtt_list_detail_pesanan_int = parseInt(product_qtt_list_detail_pesanan.replace(/\D/g, ""));
        console.log("product_qtt_list_detail_pesanan_int :", product_qtt_list_detail_pesanan_int);
        expect(product_qtt_list_detail_pesanan_int).toEqual(parseInt(ProductData.quantity2));
    } else {
        console.log("product_qtt_list_detail_pesanan_int tidak ditemukan.");
    }
    
    if (testIdValues.hasOwnProperty(this.product_original_price)) {
        const product_original_price = testIdValues[this.product_original_price]
        var product_original_price_int = parseInt(product_original_price.replace(/\D/g, ""));
        console.log("product_original_price_int :", product_original_price_int); 
        expect(product_original_price_int).toEqual(ProductData.base_price_product_2); 
    } else {
        console.log("product_original_price_int tidak ditemukan.");
    }
    
    if (testIdValues.hasOwnProperty(this.promotion_name)) {
        const promotion_name = testIdValues[this.promotion_name]
        console.log("promotion_name :", promotion_name);
    } else {
        console.log("promotion_name tidak ditemukan.");
    }

    if (testIdValues.hasOwnProperty(this.promotion_ammount)) {
        const promotion_ammount = testIdValues[this.promotion_ammount]
        var promotion_ammount_int = parseInt(promotion_ammount.replace(/\D/g, ""));
        console.log("promotion_ammount_int :", promotion_ammount_int);
        expect(promotion_ammount_int).toEqual(ProductData.discount_perproduct2);
    } else {
        console.log("promotion_ammount_int tidak ditemukan.");
    }

    // voucher product code dan amount
    if (testIdValues.hasOwnProperty(this.voucher_product_code)) {
        const voucher_product_code = testIdValues[this.voucher_product_code];
        console.log("voucher product code :", voucher_product_code);
        expect(voucher_product_code).toContain(OrderData.voucherCodeProduct);

        const voucher_product_amount = testIdValues[this.voucher_product_amount]
        var voucher_product_amount_int = parseInt(voucher_product_amount.replace(/\D/g, ""));

      // Jika voucher berupa percentage
      if (OrderData.voucherCodeProductAmountPercentage2 > 0) {
        console.log("voucher diskon produk amount after percentage :", voucher_product_amount_int);
        expect(voucher_product_amount_int).toEqual(OrderData.voucherProductAmountAfterPercentage2);

      } else if (OrderData.voucherCodeProductAmountNominal2 > 0) {
        // Jika voucher berupa nominal
        console.log("voucher diskon produk amount nominal :", voucher_product_amount_int);
        expect(voucher_product_amount_int).toEqual(OrderData.voucherCodeProductAmountNominal2);
      }
    } else {
      console.log("voucher diskon produk code tidak ditemukan");
      console.log("voucher diskon produk amount tidak ditemukan");
    }

    //harga coret
    const hargaSebelumDiskon = testIdValues[this.harga_coret_product];
    //karena id selalu ada walaupun valuenya kosong, jadi cek value ada atau tidak terlebih dahulu
    if (
        testIdValues.hasOwnProperty(this.harga_coret_product) &&
        hargaSebelumDiskon && hargaSebelumDiskon.trim() !== ""
    ) {
        var hargaSebelumDiskon_int = parseInt(hargaSebelumDiskon.replace(/\D/g, ""));
        console.log("harga coret product : ", hargaSebelumDiskon_int);
    } else {
        console.log("Produk tidak memiliki harga coret");
    }

    if (testIdValues.hasOwnProperty(this.harga_setelah_diubah_sales)) {
        const harga_setelah_diubah_sales = testIdValues[this.harga_setelah_diubah_sales]
        var harga_setelah_diubah_sales_int = parseInt(harga_setelah_diubah_sales.replace(/\D/g, ""));
        console.log("harga setelah diubah sales :", harga_setelah_diubah_sales_int);
        expect(harga_setelah_diubah_sales_int).toBe(Number(priceUpdate.product2))
      } else {
        console.log("harga ga di ubah oleh sales person");
    }

    if (testIdValues.hasOwnProperty(this.total_price_product)){
        const total_price_product = testIdValues[this.total_price_product];
        const total_price_product_int = parseInt(total_price_product.replace(/\D/g, ""), 10);
        console.log("total_price_product_int: ", total_price_product_int);
    
        if (testIdValues.hasOwnProperty(this.harga_setelah_diubah_sales)) {
            //diubah oleh sales dan apply voucher product
            if (testIdValues.hasOwnProperty(this.voucher_product_amount)){
                const total_per_produk = harga_setelah_diubah_sales_int - voucher_product_amount_int;
                console.log("Hasil kalkulasi total_per_produk (setelah diubah sales - voucher): ", total_per_produk);
                
                expect(total_price_product_int).toEqual(total_per_produk);
                expect(total_price_product_int).toEqual(ProductData.initial_price_product2);
                console.log("Hasil kalkulasi total_per_produk (setelah diubah sales - voucher) dengan total_price_product_int sudah sesuai", total_per_produk);
            }
            //diubah oleh sales saja
            else{
                console.log("Harga hanya diubah oleh sales dan tidak memiliki voucher/promo produk: ", harga_setelah_diubah_sales_int);
                expect(total_price_product_int).toBe(harga_setelah_diubah_sales_int);
                expect(harga_setelah_diubah_sales_int).toBe(ProductData.initial_price_product2);
            }
        }
    
        else if (testIdValues.hasOwnProperty(this.voucher_product_amount)) {
            //apply voucher product dan apply promo product
            if (testIdValues.hasOwnProperty(this.promotion_ammount)){
                const total_per_produk = product_original_price_int - promotion_ammount_int - voucher_product_amount_int
                console.log("Hasil kalkulasi total_per_produk (original price - promo product - voucher product): ", total_per_produk);
                expect(total_price_product_int).toEqual(total_per_produk);
                expect(total_price_product_int).toEqual(ProductData.initial_price_product2);
            } 
            //apply voucher product saja
            else{
                const total_per_produk = product_original_price_int - voucher_product_amount_int;
                console.log("Hasil kalkulasi total_per_produk (original price - voucher product): ", total_per_produk);
                
                expect(total_price_product_int).toEqual(total_per_produk);
                expect(total_price_product_int).toEqual(ProductData.initial_price_product2);
                console.log("Hasil kalkulasi total_per_produk (original price - voucher product) dengan total_price_product_int sudah sesuai", total_per_produk);
            }
        }
        //apply promo product saja
        else if (testIdValues.hasOwnProperty(this.promotion_ammount)) {
            const total_per_produk = product_original_price_int - promotion_ammount_int;
            console.log("Hasil kalkulasi total_per_produk (original price - promotion product): ", total_per_produk);
            
            expect(total_price_product_int).toEqual(total_per_produk);
            expect(total_price_product_int).toEqual(ProductData.initial_price_product2);
            console.log("Hasil kalkulasi total_per_produk (original price - promotion product) dengan total_price_product_int sudah sesuai");
        }
    } else {
        console.log("total_price_product tidak ditemukan.");
    }
}

async salesGetOrderIDInSuccessPage(OrderData){
    console.log("")
    console.log(" --------------- ada ada di step : salesGetOrderIDInSuccessPage -----------------")
   
    //Checking order id
    await this.page.waitForSelector(this.order_id,{timeout:30000});
    var order_id = await this.page.textContent(this.order_id);
    OrderData.Order_id = order_id 
    console.log('order id : ' + order_id)
}

async BuyerValidateOrderDataInSucessPage(OrderData, CustomerData){
    console.log("")
    console.log(" --------------- ada ada di step : BuyerValidateOrderDataInSucessPage -----------------")

    //Checking order id
    await this.page.waitForSelector(this.order_id,{timeout:30000});
    var order_id = await this.page.textContent(this.order_id);
    OrderData.Order_id = order_id 
    console.log('order id : ' + order_id)

    //Checking catatan pembeli
    var catatan_pembeli = await this.page.textContent(this.catatan_pembeli);
    expect(catatan_pembeli).toEqual(CustomerData.informasi_pesanan);
    console.log('catatan pembeli  : ' + catatan_pembeli)

    //Checking courier visibility
    if (OrderData.courier != 'Pengiriman Manual' && OrderData.courier != 'Tanpa Pengiriman') {
        // B2B dengan courier modified → courier name harus visible
        // B2C order pengiriman online → courier name harus visible
        const courier = await this.page.textContent(this.shipping_partner);
        console.log('Courier = ' + courier);
        expect(courier).toEqual(OrderData.courier);
    } else {
        // B2B (courier tidak di modified)
        await expect(this.page.locator(this.shipping_partner)).not.toBeVisible();
        console.log('Courier tidak ditampilkan karena menggunakan pengiriman manual/tanpa pengiriman');
    }

    //MASIH NGEBUG JIKA ONGKIR GRATIS
    // var ongkos_kirim = await this.page.textContent(this.ongkos_kirim);
    // var ongkos_kirim_int = (ongkos_kirim.replace(/\D/g, ""));
    // expect(ongkos_kirim_int).toEqual(OrderData.coureer_fee);
    // console.log('ongkos kirim : ' + ongkos_kirim)

    //Checking order promotion
    if (OrderData.promotionAutoApply > 0){
        var order_promotion_amount = await this.page.textContent(this.order_promotion_amount);
        var order_promotion_amount_int = parseInt(order_promotion_amount.replace(/\D/g, ""));
        expect(order_promotion_amount_int).toEqual(OrderData.promotionAutoApply);
        console.log('order promotion amount : ' + order_promotion_amount)
    } else {
        console.log('tidak ada order promotion')
    }
    
    //Checking order voucher
    if (OrderData.voucherAmount > 0){
        var order_voucher_amount = await this.page.textContent(this.order_voucher_amount);
        var order_voucher_amount_int = parseInt(order_voucher_amount.replace(/\D/g, ""));
        expect(order_voucher_amount_int).toEqual(OrderData.voucherAmount);
        console.log('order voucher amount : ' + order_voucher_amount)
    } else {
        console.log('tidak ada order voucher')
    }
    
    //Checking total pembayaran
    var total_pembayaran = await this.page.textContent(this.total_pembayaran);
    var total_pembayaran_int = parseInt(total_pembayaran.replace(/\D/g, ""));
    expect(total_pembayaran_int).toEqual(OrderData.total_price); 
    console.log('total pembayaran : ' + total_pembayaran)
}

async salesValidateOrderStatusB2BNeedApprovalInSuccessPage(){
    console.log("")
    console.log(" --------------- ada ada di step : salesValidateOrderStatusB2BNeedApprovalInSuccessPage -----------------")
    //untuk B2B dengan approval schema on, dan payment method Tunai, Bank Transfer, dan Bayar Tempo
    const status_pembayaran = await this.page.textContent(this.status_pembayaran);
    expect(status_pembayaran).toEqual('Menunggu Persetujuan');
    console.log('status pembayaran : ' + status_pembayaran);
}

async salesValidateOrderStatusB2BInSuccessPage(PaymentMetode){
    console.log("")
    console.log(" --------------- ada ada di step : salesValidateOrderStatusB2BInSuccessPage -----------------")
    //Untuk B2B Dropship
    //Untuk B2B dengan approval schema off

    const status_pembayaran = await this.page.textContent(this.status_pembayaran);
    if (PaymentMetode.Type == 'Tunai' || PaymentMetode.Type == 'Tempo') {
        expect(status_pembayaran).toEqual('Sudah Dibayar');
    } else if (PaymentMetode.Type == 'Bank Transfer') {
        expect(status_pembayaran).toEqual('Menunggu Pembayaran');
    }
    console.log('status pembayaran : ' + status_pembayaran);
}

async buyerValidateOrderStatusB2CInSuccessPage(){
    console.log("")
    console.log(" --------------- ada ada di step : buyerValidateOrderStatusB2CInSuccessPage -----------------")
    //Untuk B2C dengan pembayaran tunai, bank transfer, dan bayar tempo - sudah paid

    const status_pembayaran = await this.page.textContent(this.status_pembayaran);
    expect(status_pembayaran).toEqual('Sudah Dibayar');
    console.log('status pembayaran : ' + status_pembayaran);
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

    var product_name_pesanan1 = await this.page.textContent(this.product_list_detail_pesanan+">> nth=0");
    var product_name_pesanan2 = await this.page.textContent(this.product_list_detail_pesanan+">> nth=1");
    console.log('product_name_pesanan1  : ' + product_name_pesanan1)
    console.log('product_name_pesanan2  : ' + product_name_pesanan2)


    var product_qtt_list_detail_pesanan1 = await this.page.textContent(this.product_price_list_detail_pesanan+">> nth=0");
    var product_qtt_list_detail_pesanan2 = await this.page.textContent(this.product_price_list_detail_pesanan+">> nth=1");
    const product_qtt_list_detail_pesanan1_char = product_qtt_list_detail_pesanan1.slice(-1); // Extract the last character
    const product_qtt_list_detail_pesanan2_char = product_qtt_list_detail_pesanan2.slice(-1); // Extract the last character
    console.log('qtt prodak 1 : ' + product_qtt_list_detail_pesanan1_char)
    console.log('qtt prodak 2 : ' + product_qtt_list_detail_pesanan2_char)

    //expect(product_qtt_list_detail_pesanan1_char).toEqual(ProductData.quantity1);
    //expect(product_qtt_list_detail_pesanan2_char).toEqual(ProductData.quantity2);

    var product_price_list_detail_pesanan1 = await this.page.textContent(this.product_price_list_detail_pesanan+">> nth=0");
    const product_price_list_detail_pesanan1_cal = product_price_list_detail_pesanan1.slice(0, -1);
    var product_price_list_detail_pesanan1_cal_int = parseInt(product_price_list_detail_pesanan1_cal.replace(/\D/g, ""));

    var product_price_list_detail_pesanan2 = await this.page.textContent(this.product_price_list_detail_pesanan+">> nth=1");
    const product_price_list_detail_pesanan2_cal = product_price_list_detail_pesanan2.slice(0, -1);
    var product_price_list_detail_pesanan2_cal_int = parseInt(product_price_list_detail_pesanan2_cal.replace(/\D/g, ""));
    console.log('harga prodak 2 : ' + product_price_list_detail_pesanan2_cal_int)
    console.log('harga prodak 1 : ' + product_price_list_detail_pesanan1_cal_int)

    var product_Parent_name_pesanan1 = product_name_pesanan1.split(' - ')[0];
    var product_Parent_name_pesanan2 = product_name_pesanan2.split(' - ')[0];
    console.log('product_Parent_name_pesanan1 : ' + product_Parent_name_pesanan1)
    console.log('product_Parent_name_pesanan2 : ' + product_Parent_name_pesanan2)

    if (product_Parent_name_pesanan1 == ProductData.product_name1){
        expect(product_Parent_name_pesanan1).toEqual(ProductData.product_name1);
        expect(product_Parent_name_pesanan2).toEqual(ProductData.product_name2);

        expect(product_price_list_detail_pesanan1_cal_int).toEqual(ProductData.base_price_product_1);
        expect(product_qtt_list_detail_pesanan1_char).toEqual(ProductData.quantity1);

        expect(product_price_list_detail_pesanan2_cal_int).toEqual(ProductData.base_price_product_2);
        expect(product_qtt_list_detail_pesanan2_char).toEqual(ProductData.quantity2);

        console.log (' <<<<<<<<<< validate price in detail pesanan sucess done >>>>>>>>>  ' + product_Parent_name_pesanan1)
    }
    else {
        expect(product_Parent_name_pesanan1).toEqual(ProductData.product_name2);
        expect(product_Parent_name_pesanan2).toEqual(ProductData.product_name1);

        expect(product_price_list_detail_pesanan1_cal_int).toEqual(ProductData.base_price_product_2);
        expect(product_qtt_list_detail_pesanan1_char).toEqual(ProductData.quantity2);

        expect(product_price_list_detail_pesanan2_cal_int).toEqual(ProductData.base_price_product_1);
        expect(product_qtt_list_detail_pesanan2_char).toEqual(ProductData.quantity1);
        console.log (' <<<<<<<<<< validate price in detail pesanan sucess done >>>>>>>>> ' + product_Parent_name_pesanan2)

    }

    var total_product = await this.page.textContent(this.total_product);
    var total_product_int = parseInt(total_product.replace(/\D/g, ""));
    var calculation_qtt = parseInt(product_qtt_list_detail_pesanan1_char) + parseInt(product_qtt_list_detail_pesanan2_char)
    expect(total_product_int).toEqual(calculation_qtt);
    console.log('total qttpembelian  prodak  : ' + total_product)

}

async BuyerValidateOrderWithVarianInSuccessPage(OrderData, ProductData, CustomerData){

    console.log("")
    console.log(" --------------- ada ada di step : BuyerValidateOrderWithVarianInSuccessPage -----------------")


    await this.page.waitForSelector(this.order_id,{timeout:30000});

    var order_id = await this.page.textContent(this.order_id);
    OrderData.Order_id = order_id 
    console.log('order id : ' + order_id)

    // var total_pembayaran = await this.page.textContent(this.total_pembayaran);
    // var total_pembayaran_int = parseInt(total_pembayaran.replace(/\D/g, ""));
    // expect(total_pembayaran_int).toEqual(OrderData.total_price); 
    // console.log('total pembayaran : ' + total_pembayaran)

    // var status_pembayaran = await this.page.textContent(this.status_pembayaran);
    // expect(status_pembayaran).toEqual('Sudah Dibayar');
    // console.log('status pembayaran : ' + status_pembayaran)

    // var catatan_pembeli = await this.page.textContent(this.catatan_pembeli);
    // expect(catatan_pembeli).toEqual(CustomerData.informasi_pesanan);
    // console.log('catatan pembeli  : ' + catatan_pembeli)

    // var product_name_pesanan1 = await this.page.textContent(this.product_list_detail_pesanan+">> nth=0");
    // var product_name_pesanan2 = await this.page.textContent(this.product_list_detail_pesanan+">> nth=1");
    // console.log('product_name_pesanan1  : ' + product_name_pesanan1)
    // console.log(' ProductData.product_name_include_varian1  : ' +  ProductData.product_name_include_varian1)

   
    // console.log('product_name_pesanan2  : ' + product_name_pesanan2)
    // console.log(' ProductData.product_name_include_varian2  : ' +  ProductData.product_name_include_varian2)


    // var product_qtt_list_detail_pesanan1 = await this.page.textContent(this.product_price_list_detail_pesanan+">> nth=0");
    // var product_qtt_list_detail_pesanan2 = await this.page.textContent(this.product_price_list_detail_pesanan+">> nth=1");
    // const product_qtt_list_detail_pesanan1_char = product_qtt_list_detail_pesanan1.slice(-1); // Extract the last character
    // const product_qtt_list_detail_pesanan2_char = product_qtt_list_detail_pesanan2.slice(-1); // Extract the last character
    // console.log('qtt prodak 1 : ' + product_qtt_list_detail_pesanan1_char)
    // console.log('qtt prodak 2 : ' + product_qtt_list_detail_pesanan2_char)

    // //expect(product_qtt_list_detail_pesanan1_char).toEqual(ProductData.quantity1);
    // //expect(product_qtt_list_detail_pesanan2_char).toEqual(ProductData.quantity2);

    // var product_price_list_detail_pesanan1 = await this.page.textContent(this.product_price_list_detail_pesanan+">> nth=0");
    // const product_price_list_detail_pesanan1_cal = product_price_list_detail_pesanan1.slice(0, -1);
    // var product_price_list_detail_pesanan1_cal_int = parseInt(product_price_list_detail_pesanan1_cal.replace(/\D/g, ""));

    // var product_price_list_detail_pesanan2 = await this.page.textContent(this.product_price_list_detail_pesanan+">> nth=1");
    // const product_price_list_detail_pesanan2_cal = product_price_list_detail_pesanan2.slice(0, -1);
    // var product_price_list_detail_pesanan2_cal_int = parseInt(product_price_list_detail_pesanan2_cal.replace(/\D/g, ""));
    // console.log('harga prodak 2 : ' + product_price_list_detail_pesanan2_cal_int)
    // console.log('harga prodak 1 : ' + product_price_list_detail_pesanan1_cal_int)

    // var product_Parent_name_pesanan1 = product_name_pesanan1.split(' - ')[0];
    // var product_Parent_name_pesanan2 = product_name_pesanan2.split(' - ')[0];
    // console.log('product_Parent_name_pesanan1 : ' + product_name_pesanan1)
    // console.log('product_Parent_name_pesanan2 : ' + product_name_pesanan2)

    // if (product_name_pesanan1 == ProductData.product_name_include_varian1){
    //     expect(product_name_pesanan1).toEqual(ProductData.product_name_include_varian1);
    //     expect(product_name_pesanan2).toEqual(ProductData.product_name_include_varian2);

    //     expect(product_price_list_detail_pesanan1_cal_int).toEqual(ProductData.base_price_product_1);
    //     expect(product_qtt_list_detail_pesanan1_char).toEqual(ProductData.quantity1);

    //     expect(product_price_list_detail_pesanan2_cal_int).toEqual(ProductData.base_price_product_2);
    //     expect(product_qtt_list_detail_pesanan2_char).toEqual(ProductData.quantity2);

    //     console.log (' <<<<<<<<<< validate price in detail pesanan sucess done >>>>>>>>>  ' + product_Parent_name_pesanan1)
    // }
    // else {
    //     expect(product_name_pesanan1).toEqual(ProductData.product_name_include_varian2);
    //     expect(product_name_pesanan2).toEqual(ProductData.product_name_include_varian1);

    //     expect(product_price_list_detail_pesanan1_cal_int).toEqual(ProductData.base_price_product_2);
    //     expect(product_qtt_list_detail_pesanan1_char).toEqual(ProductData.quantity2);

    //     expect(product_price_list_detail_pesanan2_cal_int).toEqual(ProductData.base_price_product_1);
    //     expect(product_qtt_list_detail_pesanan2_char).toEqual(ProductData.quantity1);
    //     console.log (' <<<<<<<<<< validate price in detail pesanan sucess done >>>>>>>>> ' + product_Parent_name_pesanan2)

    // }

    // var total_product = await this.page.textContent(this.total_product);
    // var total_product_int = parseInt(total_product.replace(/\D/g, ""));
    // var calculation_qtt = parseInt(product_qtt_list_detail_pesanan1_char) + parseInt(product_qtt_list_detail_pesanan2_char)
    // expect(total_product_int).toEqual(calculation_qtt);
    // console.log('total qttpembelian  prodak  : ' + total_product)

}

async selsValidateOrderUsingTransferInSuccessPage(OrderData,DiscountPrice, ProductData)
{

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

async selsValidateOrderInSuccessPage(OrderData,DiscountPrice, ProductData)
{
    await this.page.waitForSelector(this.order_id,{timeout:30000});

    var order_id = await this.page.textContent(this.order_id);
    OrderData.Order_id = order_id

    var setup_price = (parseInt(DiscountPrice.discount1)+parseInt(DiscountPrice.discount2))
    console.log('total price asetup : ' + setup_price )
    var total_pembayaran = await this.page.textContent(this.total_pembayaran);
    var total_pembayaran_int = parseInt(total_pembayaran.replace(/\D/g, ""));
    expect(total_pembayaran_int).toEqual(setup_price); 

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
    await this.page.waitForTimeout(1000); 
    console.log('oms url = '+OMS_url.url)
    await this.page.goto(OMS_url.url, {timeout:60000});
    await this.page.waitForTimeout(1000); 

    console.log(`----------- Successfully open URL-------------`);
    //await this.home.checkNotificationReminder();
}

async buyerClickOnBuatPesananBaruBtn(){
    await this.page.click(this.buat_pesanan_baru_btn)
    await this.page.waitForTimeout(1000); 
}

async userCountTotalProductInOrder(OrderData){
    console.log("=========================================");
    console.log("------ANDA BERADA DI STEP userCountTotalProductInOrder-----");
    console.log("=========================================");

    await this.page.waitForSelector(this.order_product_container, { timeout: 30000 });
    const productElements = await this.page.$$(this.order_product_container);
    const count = productElements.length;
    console.log(`Total produk dalam pesanan: ${count}`);
    OrderData.total_product = count.toString();
}

}
module.exports = {MelakaCatalogPromotionOrderSuccess};
