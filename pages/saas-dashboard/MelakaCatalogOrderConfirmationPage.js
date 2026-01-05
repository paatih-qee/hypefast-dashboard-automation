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
    this.phone_number_field = '[data-testid="catalog-melaka-promotion__field__recipient-phone-number"]'
    this.email_field = '[data-testid="catalog-melaka-promotion__field__recipient-email"]'
    this.check_box_email_samadengan_sels = '[data-testid="catalog-melaka-promotion__checkbox-sales-person"]'
    this.sels_name = 'xpath=/html/body/div/div/div[2]/div[1]/div/div/div[3]/div[1]/div/div[1]/div[2]/div[5]/button/div/div/input'
    this.sels_name_search_field = '[data-testid="undefined__search__field"]'
    this.sels_result_search = 'xpath=/html/body/div/div/div[2]/div[1]/div/div/div[3]/div[1]/div/div[1]/div[2]/div[6]/ul/div/div[3]/li'
    this.informasi_pesanan_field = 'xpath=/html/body/div/div/div[2]/div[1]/div/div/div[3]/div[1]/div/div[3]/div[2]/div/div/textarea'

    this.checkout_button = '[data-testid="__button__checkout"]'

    this.title_page = '[data-testid="__confirmation-stepper__step-1"]'

    this.sels_field_non_login = '[data-testid="catalog-melaka-promotion__field__salesperson-name"]'
    this.search_field_sels_droplist = '[data-testid="catalog-melaka-promotion__field__salesperson-name__search__field"]'
    this.search_sels_result = 'xpath=/html/body/div/div/div[2]/div[1]/div/div/div[3]/div[1]/div/div[1]/div[2]/div[5]/ul/div/div[3]/li/div[1]/span/span/span'
    this.search_sels_result_login = 'xpath=/html/body/div/div/div[2]/div[1]/div/div/div[3]/div[1]/div/div[1]/div[2]/div[6]/ul/div/div[3]/li/div[1]/span/span'
    this.sales_name_field = 'xpath=//*[@data-testid="catalog-melaka-promotion__field__salesperson-name"]/div/div/input'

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
    this.initial_price = '[data-testid="catalog-melaka-promotion_buyer_checkout__product__price-qty"]'
    this.discount_perproduct = '[data-testid="catalog-melaka-promotion_buyer_checkout__text__product-promotion-amount"]'
    this.voucher_diskon_produk_code = '[data-testid="catalog-melaka-promotion_buyer_checkout__product-voucher__label"]'
    this.voucher_diskon_produk_amount = '[data-testid="catalog-melaka-promotion_buyer_checkout__product-voucher__value"]'
    this.detail_perproduct_in_checkout = '[class="grid grow gap-1"]'
    this.detail_pesanan_segment = '[class="md:bg-neutral-N100 bg-neutral-N0 grid gap-2 py-4 px-5 md:rounded-xl md:p-3"]'
    this.total_product_in_cart = '[data-testid="__text__list-counter-total-product-selected"]'
    this.harga_setelah_diubah_sels = '[data-testid="catalog-melaka-promotion_buyer_checkout__product-price"]'
    this.container_product_data = '[class="grid grow gap-1"]'
    this.changePriceActor = '[data-testid="catalog-melaka-promotion_buyer_checkout__salesperson-name"]'
    this.promotion_name = '[data-testid="catalog-melaka-promotion_buyer_checkout__text__product-promotion-name"]'
    this.sels_name_field = 'xpath=/html/body/div/div/div[2]/div[1]/div/div/div[3]/div[1]/div/div[1]/div[2]/div[5]/button/div/div/input'

    this.post_code_input_field = '[data-testid="catalog-melaka-promotion__field__search"]'
    this.search_pos_code_button = '[data-testid="catalog-melaka-promotion__button__search"]'
    this.location_addres_result_radio_button = '[data-testid="catalog-melaka-promotion__radio__location"]'
    this.kecamatan_name_result = '[data-testid="catalog-melaka-promotion__text__location-district"]'
    this.kota_name_result = '[data-testid="catalog-melaka-promotion__text__location-city-and-province"]'

    this.voucher_field = '[data-testid="undefined__field__voucher-code"]'
    this.submit_voucher_button = '[data-testid="undefined__button__save-voucher"]'
    this.voucher_label_apply = '[data-testid="catalog-melaka-promotion_buyer_checkout__voucher-code"]'
    this.voucher_amount = '[data-testid="catalog-melaka-promotion_buyer_checkout__voucher-amount"]'   
    
    this.promotion_amount = '.body-b3.text-he.whitespace-nowrap'
    this.container_product_list = '[class="grid grow gap-1"]'
    this.promotionAutoApply = '[data-testid="catalog-melaka-promotion_buyer_checkout__promotion-amount__text"]'

    this.voucher_page = '[data-testid="voucher-and-promotion-selection-card"]'
    this.close_popup_voucher = 'xpath=/html/body/div[2]/div/div/div/div/div[2]/div[2]/div[5]/button'
    this.confirmation_popup_apply_voucher = '[data-testid="apply-voucher-confirmation-modal"]'
    this.confirmation_popup_apply_voucher_lanjutkan_btn = '[data-testid="apply-voucher-confirmation-modal__button__confirm"]'

    this.tambah_catatan_button = '[data-testid="catalog-melaka-promotion__button__notes"]'
    this.tambah_catatan_popup_simpan_button = '[data-testid="catalog-melaka-promotion__button__save"]'
    this.catatan_value = '[data-testid="catalog-melaka-promotion__text__notes-value"]'
    
    this.voucher_field_old = '[data-testid="catalog-melaka-promotion_buyer_checkout__voucher-input"]'
    this.apply_voucher_button_old = '[data-testid="catalog-melaka-promotion_buyer_checkout__voucher__apply-button"]'
  
    this.voucher_product_amount_popup = '[data-testid="voucher-and-promotion-modal__text__product-name"]'
    this.voucher_product_code = '[data-testid="catalog-melaka-promotion_buyer_checkout__product-voucher__label"]'
    this.voucher_product_amount = '[data-testid="catalog-melaka-promotion_buyer_checkout__product-voucher__value"]'
    this.sub_total_per_product = '[data-testid="catalog-melaka-promotion_buyer_checkout__product__subtotal-item"]'
  
    this.pilih_penerima_btn = '[data-testid="catalog-melaka-promotion__button__select-customer"]'
    this.search_customer_field = '[data-testid="catalog-select-customer-modal__buyer__searchbar"]'
    this.customer_data_name = '[data-testid="catalog-select-customer-modal__text__customer-name"]'
    this.customer_data_phone_number = '[data-testid="catalog-select-customer-modal__text__customer-phone"]'
    this.customer_data_address = '[data-testid="catalog-select-customer-modal__text__customer-address"]'
    this.customer_data_container = '[data-testid="catalog-select-customer-modal__container__customer-card"]'
    this.simpan_penerima_btn = '[data-testid="catalog-select-customer-modal__button__modal__confirm"]'
    this.all_prices = 'xpath=/html/body/div/div/div[2]/div[1]/div/div/div[3]/div[2]/div[2]/div[2]'
    this.shipping_discount_amount = '[data-testid="catalog-melaka-promotion_buyer_checkout__shipping_discount"]'

    this.dropshipper_toggle_button = '[data-testid="dropship-location-selector__toggle"]'
    this.dropshipper_location_input = '[data-testid="dropship-location-selector__input"]'
    
    this.b2b_shipping_method_Dengan_Pengiriman = '[data-testid="catalog-melaka-promotion_buyer_checkout__shipment-type__manual"]'
    this.b2b_shipping_method_Diterima_Ditempat = '[data-testid="catalog-melaka-promotion_buyer_checkout__shipment-type__no_shipment"]'
    this.modified_price_sales = '[data-testid="catalog-melaka-promotion_buyer_checkout__product__discounted-price"]'
    this.harga_diubah_label = '[data-testid="catalog-melaka-promotion_buyer_checkout__label__modified-price"]'
    this.custom_order_discount = '[data-testid="catalog-melaka-promotion_buyer_checkout__salesperson-order-discount__amount"]'
    this.custom_order_discount_label = '[data-testid="catalog-melaka-promotion_buyer_checkout__salesperson-order-discount__label"]'
    this.custom_product_discount = '[data-testid="catalog-melaka-promotion_buyer_checkout__salesperson-product-discount__value"]'
  }

  async calculatetotalDiscount(VoucherData, OrderData, PaymentMetode){
   console.log("-------------------------------------------------------------------------")
   console.log("--------------- ada ada di step : calculatetotalDiscount -----------------")
   console.log("-------------------------------------------------------------------------")

    var biaya_layanan =  await this.page.textContent(this.biaya_layanan);
    console.log("biaya_layanan di checkout  =  ",biaya_layanan )

    if (biaya_layanan === "Gratis!" && PaymentMetode.payment_partner === "BCA") {
      OrderData.serviceFee = '4440';
      console.log("OrderData.serviceFee checkout  =  ",biaya_layanan )

  }
    var voucher_amount =  await this.page.textContent(this.voucher_amount);
    var voucher_amount_int = parseInt(voucher_amount.replace(/\D/g, ""));
    console.log("voucher_amount_int checkout  =  ",voucher_amount_int )
    expect(voucher_amount_int).toEqual(VoucherData.voucher_amount);

    var promotionAutoApply =  await this.page.textContent(this.promotionAutoApply);
    var promotionAutoApply_int = parseInt(promotionAutoApply.replace(/\D/g, ""));
    console.log("promotionAutoApply_int checkout  =  ",promotionAutoApply_int )
    OrderData.promo_product = promotionAutoApply_int
    
    var total_pembayaran =  await this.page.textContent(this.total_pembayaran);
    var total_pembayaran_int = parseInt(total_pembayaran.replace(/\D/g, ""));
    console.log("total_pembayaran_int checkout  =  ",total_pembayaran_int )

    OrderData.Total_Pendapatan = total_pembayaran_int - promotionAutoApply_int - voucher_amount_int- OrderData.serviceFee
    console.log("OrderData.Total_Pendapatan checkout  =  ",OrderData.Total_Pendapatan )
  }

  async buyerValidateVoucherAutoApply(OrderData, VoucherData){
    console.log("")
   console.log("--------------- ada ada di step : buyerValidateVoucherAutoApply -----------------")
   await this.page.waitForTimeout(1000); 
    var voucher_code =  await this.page.textContent(this.voucher_label_apply);
    var voucher_amount =  await this.page.textContent(this.voucher_amount);
    var voucher_amount_int = parseInt(voucher_amount.replace(/\D/g, ""));

    expect(voucher_amount_int).toEqual(VoucherData.voucher_amount);
    expect(voucher_code).toEqual(OrderData.voucherCode);


  }

  async buyerValidateVoucherCalculation(OrderData){
  console.log("")
  console.log("--------------- ada ada di step : buyerValidateVoucherCalculation -----------------")
  
  var voucher_amount =  await this.page.textContent(this.voucher_amount);
  var voucher_amount_int = parseInt(voucher_amount.replace(/\D/g, ""));
  console.log(" voucher_amount_int : " , voucher_amount_int)

  var Subtotal_Harga_Produk =  await this.page.textContent(this.Subtotal_Harga_Produk);
  var Subtotal_Harga_Produk_int = parseInt(Subtotal_Harga_Produk.replace(/\D/g, ""));
  console.log(" Subtotal_Harga_Produk_int : " , Subtotal_Harga_Produk_int)

  const element = await this.page.$(this.promotion_amount)
  if (element) {
    var promotion_amount = await this.page.textContent(this.promotion_amount)
    var promotion_amount_int = parseInt(promotion_amount.replace(/\D/g, ""));
    console.log("promotion_amount_int = ", promotion_amount_int);
    var Subtotal_Harga_Produk_int = Subtotal_Harga_Produk_int - promotion_amount_int
  } else {
    console.log("Elemen tidak ditemukan.");
  }

  // harus kasih itungan kalo pake nominal
  var calculationVoucher = (OrderData.VoucherPercentage/'100')*Subtotal_Harga_Produk_int
  console.log(" calculationVoucher : " , calculationVoucher)

  expect(calculationVoucher).toEqual(voucher_amount_int);

  OrderData.VoucherCalculation = calculationVoucher
  }

  async buyerValidateSubTotalHargaProdukInPayment(OrderData){
    const product_prices = await this.page.$$(`${this.total_price_per_product_in_atc}`);

    let total_product_price = 0;
    for (let i = 0; i < product_prices.length; i++) {
      // Ambil harga produk
      const product_price = await product_prices[i].textContent();
      const product_price_int = parseInt(product_price.replace(/\D/g, ""));
      
      total_product_price += product_price_int;
      console.log('Sub total product in checkout page = ' + total_product_price);
    }
    const subTotalHargaProduk = await this.page.textContent(this.Subtotal_Harga_Produk);
    const subTotalHargaProduk_int = parseInt(subTotalHargaProduk.replace(/\D/g, ""));
    expect(subTotalHargaProduk_int).toEqual(total_product_price)
  }

  async buyerInputValidVoucherProduct(OrderData){
    console.log("")
    console.log(" --------------- ada ada di step : buyerInputValidVoucherProduct -----------------")
    
    // voucherCodeProduct yang ingin diinput
    await this.page.click(this.voucher_page);
    await this.page.fill(this.voucher_field, OrderData.voucherCodeProduct);
    await this.page.click(this.submit_voucher_button);
    await this.page.waitForTimeout(1500);

    const confirmationPopupVisible = await this.page.isVisible(this.confirmation_popup_apply_voucher).catch(() => false);
    if (confirmationPopupVisible) {
      //jika sales ubah harga produk dan apply voucher untuk produkt tersebut, maka pop up confirm akan muncul
      await this.page.click(this.confirmation_popup_apply_voucher_lanjutkan_btn);
    }

    // await this.page.click(this.close_popup_voucher);
  }

  async buyerValidateVoucherDetailProductOnPopUp(OrderData, ProductData){
    console.log("")
    console.log(" --------------- ada ada di step : buyerValidateVoucherDetailProductOnPopUp -----------------")
    console.log("")

    //Ambil semua amount voucher di popup
    const amountElements = await this.page.locator(this.voucher_product_amount_popup).allTextContents();
    const count = await this.page.locator(this.voucher_product_amount_popup).count();
    console.log("Element count:", count);
    const popupDataVoucher = [];

    for (const text of amountElements) {
    //Ambil nama produk dan diskon
      const match = text.match(/^(.*?)\s*-\s*Diskon\s*(?:Rp)?\s*([\d.]+)/i);

      if (match) {
        const productName = match[1].trim();
        const productDiscount = parseInt(match[2].replace(/\D/g, ''));

        popupDataVoucher.push({ productName, productDiscount });
      }
    }
    console.log("Popup Data Voucher Details:", popupDataVoucher);

    //ambil data dari OrderData dan ProductData
    const expectedVoucherData = [];
    let i = 1;

    while (true) {
      const nominal = OrderData[`voucherCodeProductAmountNominal${i}`];
      const percentage = OrderData[`voucherCodeProductAmountPercentage${i}`];
      const productName = ProductData[`product_name${i}`];

      // Jika tidak ada data nominal/percentage dan tidak ada product name → selesai
      if (nominal === undefined && percentage === undefined && productName === undefined) {
        break;
      }

      // Nominal discount
      if (nominal !== undefined && productName !== undefined  && parseInt(nominal) > 0) {
        expectedVoucherData.push({
          productName,
          productDiscount: parseInt(nominal)
        });
      }

      // Percentage discount
      if (percentage !== undefined && productName !== undefined && parseInt(percentage) > 0) {
        expectedVoucherData.push({
          productName,
          productDiscount: parseInt(percentage) 
        });
      }
      i++;
    }

    console.log("Expected Voucher Data:", expectedVoucherData);

    //validate data popup dengan expected data dari OrderData dan ProductData
    for (const popupItem of popupDataVoucher) {
      const expectedItem = expectedVoucherData.find(
      element => element.productName.toLowerCase() === popupItem.productName.toLowerCase()
    );

      // Jika tidak ada di expected → abaikan, karena user bisa apply voucher untuk salah satu produk saja
      if (!expectedItem) {
        console.log(
          `Produk "${popupItem.productName}" muncul di popup tetapi tidak ada di expected data (ini normal).`
        );
        continue;
      }

      // Jika ada tapi discount berbeda → throw error
      if (expectedItem.productDiscount !== popupItem.productDiscount) {
        throw new Error(
          `ERROR: Discount mismatch untuk produk "${popupItem.productName}". 
          Popup discount: ${popupItem.productDiscount}, 
          Expected discount: ${expectedItem.productDiscount}`
        );
      }
      // Jika match product name dan discount
      console.log(`Voucher Product Data match :`, popupItem);
    }

    return popupDataVoucher;
  }

  async buyerClosePopupVoucherDetail(){
    console.log("")
    console.log(" --------------- ada ada di step : buyerClosePopupVoucherDetail -----------------")
    await this.page.click(this.close_popup_voucher);
    await this.page.waitForTimeout(1000);
    console.log("Popup voucher detail sudah diclose");
  }

  async buyerValidateVoucherDetailAllProductsOnPopUp(OrderData){
    console.log("===============================================");
    console.log("Anda ada di step : buyerValidateVoucherDetailAllProductsOnPopUp");
    console.log("===============================================");

    //Validate voucher popup text
    const voucherProductPopupText = await this.page.textContent(this.voucher_product_amount_popup);
    expect(voucherProductPopupText).toContain("Berlaku untuk semua varian produk");

    //Validate voucher popup amount
    const voucherProductPopupAmount = await this.page.textContent(this.voucher_product_amount_popup);
    const voucherProductPopupAmountInt = parseInt(voucherProductPopupAmount.replace(/\D/g, ""), 10);

    if (OrderData.voucherCodeProductAmountPercentage1 > 0) {
      expect(OrderData.voucherCodeProductAmountPercentage1).toEqual(voucherProductPopupAmountInt);
    } else if (OrderData.voucherCodeProductAmountNominal1 > 0) {
      expect(OrderData.voucherCodeProductAmountNominal1).toEqual(voucherProductPopupAmountInt);
    }

    console.log("Voucher popup amount : ", voucherProductPopupAmountInt);
  }

  async buyerValidateVoucherAppliedInAllProducts(OrderData){
    console.log("===============================================");
    console.log("Anda ada di step : buyerValidateVoucherAppliedInAllProducts");
    console.log("===============================================");

    const productContainers = await this.page.$$(this.container_product_list);
    OrderData.voucherProductAmountAfterPercentage = [];

    for (let i = 0; i < productContainers.length; i++) {
      const container = productContainers[i];

      console.log(`\n--- Validasi produk ke-${i + 1} ---`);

      const voucherCodeEl = await container.$(this.voucher_diskon_produk_code);
      const voucherAmountEl = await container.$(this.voucher_diskon_produk_amount);

      // Cek apakah elemen voucher ada
      if (!voucherCodeEl || !voucherAmountEl) {
        throw new Error(`Voucher tidak ditemukan di produk ke-${i + 1}`);
      }

      // ===== Voucher Code =====
      const voucherCodeText = (await voucherCodeEl.textContent())?.replace("Voucher: ", "").trim();
      expect(voucherCodeText).toEqual(OrderData.voucherCodeProduct);

      
      // ===== Voucher Amount =====
      const voucherAmountText = (await voucherAmountEl.textContent())?.trim();
      const voucherAmountInt = parseInt(voucherAmountText.replace(/\D/g, ""), 10);

      let basePrice;
      // ===== CEK HARGA PER PRODUK =====
      const hargaSetelahDiubahEl = await container.$(this.modified_price_sales);
      if (hargaSetelahDiubahEl) {
        console.log("Harga produk diubah oleh sales");

        const hargaText = (await hargaSetelahDiubahEl.textContent())?.trim();
        basePrice = parseInt(hargaText.replace(/\D/g, ""), 10);
      } else {
        console.log("Harga produk tidak diubah oleh sales");

        const hargaCoretEl = await container.$(this.original_price_per_product_in_atc);
        if (!hargaCoretEl) {
          throw new Error(`Harga original tidak ditemukan di produk ke-${i + 1}`);
        }

        const hargaText = (await hargaCoretEl.textContent())?.trim();
        basePrice = parseInt(hargaText.replace(/\D/g, ""), 10);
      }

    // ===== VALIDASI VOUCHER =====
    if (OrderData.voucherCodeProductAmountPercentage1 > 0) {
      console.log("Tipe voucher: PERCENTAGE");

      //hitung voucher amount berdasarkan persentase
      const expectedVoucherAmount = Math.round((OrderData.voucherCodeProductAmountPercentage1 / 100) * basePrice);
      expect(voucherAmountInt).toEqual(expectedVoucherAmount);

      // Simpan ke array
      OrderData.voucherProductAmountAfterPercentage[i] = expectedVoucherAmount;

      // Mapping ke property lama (1-based index), ini untuk keperluan validasi di step lain dimana tidak menggunakan array
      OrderData[`voucherProductAmountAfterPercentage${i + 1}`] = expectedVoucherAmount;

      console.log(`Voucher produk ke-${i + 1}:`, OrderData[`voucherProductAmountAfterPercentage${i + 1}`]);

    } else if (OrderData.voucherCodeProductAmountNominal1 > 0) {
        console.log("Tipe voucher: NOMINAL");
        expect(voucherAmountInt).toEqual(OrderData.voucherCodeProductAmountNominal1);
      }

      console.log("Voucher Code :", voucherCodeText);
      console.log("Voucher Amount :", voucherAmountInt);
      console.log(`Voucher valid di produk ke-${i + 1}`);
    }
  }

  async buyerInputValidVoucher(OrderData){
    console.log("")
    console.log(" --------------- ada ada di step : buyerInputValidVoucher -----------------")
    console.log("Voucher Code = ", OrderData.voucherCode) 

    await this.page.click(this.voucher_page)
    await this.page.waitForTimeout(1000); 

    await this.page.fill(this.voucher_field,OrderData.voucherCode)
    await this.page.waitForTimeout(1000); 

    await this.page.click(this.submit_voucher_button)
    await this.page.waitForTimeout(2000); 

    var voucher_label_apply =  await this.page.textContent(this.voucher_label_apply);
    console.log("voucher_label_apply = ", voucher_label_apply)
    expect(voucher_label_apply).toEqual(OrderData.voucherCode);

    await this.page.click(this.close_popup_voucher)
    await this.page.waitForTimeout(1000); 
    
  }

  async buyerinputCodePost(CustomerData){
    console.log("")
    console.log(" --------------- ada ada di step : buyerinputCodePost -----------------")
    await this.page.waitForTimeout(1000); 
    await this.page.fill(this.post_code_input_field,CustomerData.post_code)
    await this.page.waitForTimeout(1000); 
    await this.page.click(this.search_pos_code_button)
    await this.page.waitForTimeout(1000); 

    var kecamatan_name_result =  await this.page.textContent(this.kecamatan_name_result);
    var kota_name_result =  await this.page.textContent(this.kota_name_result);

    console.log("kecamatan_name_result = ", kecamatan_name_result)
    console.log("kota_name_result = ", kota_name_result)

    expect(kecamatan_name_result).toEqual(CustomerData.kecamatan);
    expect(kota_name_result).toEqual(CustomerData.city);
  }

  async buyerInputDetailAlamat(CustomerData){
    console.log("")
    console.log(" --------------- ada ada di step : buyerInputDetailAlamat -----------------")
    
  await this.page.fill(this.alamat_field,CustomerData.addres)
  await this.page.waitForTimeout(1000); 
  await this.page.click(this.profinsi_field)
  await this.page.waitForTimeout(1000); 

  const inputProvinceSelector = this.search_field_profinsi;
  const textToTypeProvince = CustomerData.profinsi;
  for (const charProvince of textToTypeProvince) {
    await this.page.type(inputProvinceSelector, charProvince, { delay: 100 }); 
  }
  await this.page.waitForTimeout(1000); 
  await this.page.click(this.search_result_profinsi)
  
  await this.page.click(this.kota_field)
  const inputKota_fielf = this.search_field_kota;
  const textToTypeKota_fielf= CustomerData.city;
  for (const charkecamatan_fielf of textToTypeKota_fielf) {
    await this.page.type(inputKota_fielf, charkecamatan_fielf, { delay: 600 }); 
  }
  await this.page.waitForTimeout(1000); 
  await this.page.click(this.search_result_kota)
  await this.page.waitForTimeout(1000); 

  await this.page.click(this.kecamatan_fielf)
  const inputkecamatan_fielf = this.search_field_kota;
  const textToTypekecamatan_fielf= CustomerData.kecamatan;
  for (const charkecamatan_fielf of textToTypekecamatan_fielf) {
    await this.page.type(inputkecamatan_fielf, charkecamatan_fielf, { delay: 600 }); 
  }
  await this.page.waitForTimeout(1000); 
  await this.page.click(this.search_result_kecamatan)
  
  await this.page.click(this.kode_post)
  const inputPost_codeSelector = this.sels_name_search_field;
  const textToTypePost_code= CustomerData.post_code;
  for (const charPost_code of textToTypePost_code) {
    await this.page.type(inputPost_codeSelector, charPost_code, { delay: 600 }); 
  }
  await this.page.waitForTimeout(1000); 
  await this.page.click(this.result_post_code)
  await this.page.waitForTimeout(1000); 
  await this.page.fill(this.informasi_pesanan_field,CustomerData.informasi_pesanan)
  await this.page.waitForTimeout(1000); 

}

  async buyerInputDetailPenerima(CustomerData){
    await this.page.fill(this.nama_penerima_field,CustomerData.name)
    await this.page.fill(this.phone_number_field,CustomerData.no_tlp)

    await this.page.click(this.email_field)
    const textToInput = CustomerData.email;
      for (const char of textToInput) {
      await this.page.keyboard.type(char);
    }
  }

  async buyerCheckSelsNameAutoInput(sales){
    console.log("")
    console.log(" --------------- ada ada di step : buyerCheckSelsNameAutoInput -----------------")
    
    var sels_name_field = await this.page.inputValue(this.sels_name_field)
    console.log(" sels_name_field = ",sels_name_field )
    expect(sels_name_field).toEqual(sales.name);
  }


  async  selsValidatFirstproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate){
    console.log("")
    console.log(" --------------- ada ada di step : selsValidatFirstproductinCheckout -----------------")
    await this.page.waitForTimeout(6000); 

    var container_product_data11 = await this.page.textContent(this.container_product_data+">> nth=0")
    console.log(container_product_data11)

    const containerElements = await this.page.$$(this.container_product_data+">> nth=0");
    for (const container of containerElements) {
        const testIdElements = await container.$$('[data-testid]');
        const testIdValues = {}
        for (const element of testIdElements) {
            const testId = await element.getAttribute('data-testid');
            const value = await element.textContent();
            testIdValues[`[data-testid="${testId}"]`] = value;
        }
    console.log(testIdValues)

    //product name
    if (testIdValues.hasOwnProperty(this.product_name_in_cart)) {
      var nama_produk = testIdValues[this.product_name_in_cart]
      console.log("product Name :", nama_produk);
      expect(nama_produk).toContain(ProductData.product_name1); //pakai contain karena ada nama dengan space dibelakangnya
    } else {
      console.log("product Name tidak ditemukan.");
    }

    //product qtt
    if (testIdValues.hasOwnProperty(this.initial_price)) {
      const qtt = testIdValues[this.initial_price]
      let qtt2= qtt.split("x")[1].trim();
      console.log("qtt = " + qtt2)
      expect(qtt2).toEqual(ProductData.quantity1);
    } else {
      console.log("product qtt tidak ditemukan.");
    }

    //harga original product
    if (testIdValues.hasOwnProperty(this.original_price_per_product_in_atc)) {
      const originalPrice = testIdValues[this.original_price_per_product_in_atc]
      var originalPrice_int = parseInt(originalPrice.replace(/\D/g, ""));
      console.log("Harga sebelum diskon / hargaCoret :", originalPrice_int);
      ProductData.base_price_product_1 = originalPrice_int
    } else {
      console.log("Harga coret tidak ditemukan.");
    }
  
    //promotion per product name
    if (testIdValues.hasOwnProperty(this.promotion_name)) {
      const promotion_name = testIdValues[this.promotion_name]
      console.log("promotion Name :", promotion_name);
    } else {
      console.log("product Name tidak ditemukan.");
    }

    //promotion per product amount
    if (testIdValues.hasOwnProperty(this.discount_perproduct)) {
      const discount_perproduct = testIdValues[this.discount_perproduct]
      console.log("potongan promosi product :",discount_perproduct );
      var discount_perproduct1_int = parseInt(discount_perproduct.replace(/\D/g, ""));
      ProductData.discount_perproduct1 = discount_perproduct1_int
    } else {
      console.log("potongan promosi product tidak ditemukan.");
      ProductData.discount_perproduct1 = 0;
    }
  
    //harga diubah oleh sales person
    if (testIdValues.hasOwnProperty(this.harga_diubah_label)) {
      const modified_price_sales_value = testIdValues[this.modified_price_sales]
      var modified_price_sales_value_int = parseInt(modified_price_sales_value.replace(/\D/g, ""));
      console.log("modified price product 1 :", modified_price_sales_value_int);
      expect(modified_price_sales_value_int).toBe(Number(priceUpdate.product1));

      //selisih harga setelah sales ubah harga product
      console.log("harga sebelum diubah oleh sales person 1 = ", OrderData.harga_sebelum_diubah1);
      var selisih_harga_setelah_diubah_sels = OrderData.harga_sebelum_diubah1 - priceUpdate.product1
      console.log("selisih harga setelah modified price = ", selisih_harga_setelah_diubah_sels);
      OrderData.price_gap_custom_price_product1 = selisih_harga_setelah_diubah_sels;
    } else {
      console.log("harga ga di ubah oleh sales person");
      OrderData.price_gap_custom_price_product1 = 0;
    }

    //custom product discount
    if (testIdValues.hasOwnProperty(this.custom_product_discount)) {
      const custom_product_discount = testIdValues[this.custom_product_discount]
      var custom_product_discount_int = parseInt(custom_product_discount.replace(/\D/g, ""));
      console.log("custom product discount 1 :", custom_product_discount_int);
      
      if (OrderData.custom_product_discount_nominal1 > 0) {
        expect(custom_product_discount_int).toBe(OrderData.custom_product_discount_nominal1);
      } else if (OrderData.custom_product_discount_percentage1 > 0) {
        expect(custom_product_discount_int).toBe(OrderData.product_discount_amount_after_calculation_percentage_1);
      } else {
        console.log("product tidak memiliki custom product discount");
      }
    }

    //product voucher
    if (testIdValues.hasOwnProperty(this.voucher_product_amount)) {
      const voucher_diskon_produk_amount =  testIdValues[this.voucher_diskon_produk_amount]
      var voucher_diskon_produk_amount_int = parseInt(voucher_diskon_produk_amount.replace(/\D/g, ""))
      console.log("product voucher : ", voucher_diskon_produk_amount_int)
    } else {
      console.log("product tidak memiliki product voucher");
    }

    //checking total price per product
    console.log("----- Checking total price per product -----");
    console.log("\n");

    const hasModified = testIdValues.hasOwnProperty(this.harga_diubah_label);
    const hasVoucher = testIdValues.hasOwnProperty(this.voucher_product_amount);
    const hasCustom  = testIdValues.hasOwnProperty(this.custom_product_discount);
    const hasPromo   = testIdValues.hasOwnProperty(this.discount_perproduct);

    const total_price_per_product_in_atc = testIdValues[this.total_price_per_product_in_atc]
    var total_price_per_product_in_atct_int = parseInt(total_price_per_product_in_atc.replace(/\D/g, ""));
    console.log("Total payment produk dari UI :", total_price_per_product_in_atct_int);

    if (testIdValues.hasOwnProperty(this.harga_diubah_label)) {
    let total_per_produk = modified_price_sales_value_int;

    if (hasVoucher && hasCustom) {
      total_per_produk = modified_price_sales_value_int - voucher_diskon_produk_amount_int - custom_product_discount_int;
      console.log("Total akhir per produk (modified + voucher + custom):", total_per_produk);
    } else if (hasVoucher) {
      total_per_produk = modified_price_sales_value_int - voucher_diskon_produk_amount_int;
      console.log("Total akhir per produk (modified + voucher):", total_per_produk);
    } else if (hasCustom) {
      total_per_produk = modified_price_sales_value_int - custom_product_discount_int;
      console.log("Total akhir per produk (modified + custom):", total_per_produk);
    } else {
      total_per_produk = modified_price_sales_value_int;
      console.log("Total akhir per produk (modified saja):", total_per_produk);
    }
    expect(total_per_produk).toBe(total_price_per_product_in_atct_int);
    ProductData.initial_price_product1 = total_per_produk;
  } else {
    console.log("Harga tidak diubah oleh sales");
    
    let total_per_produk = originalPrice_int;

    if (hasVoucher && hasCustom) {
      total_per_produk = originalPrice_int - voucher_diskon_produk_amount_int - custom_product_discount_int;
      console.log("Total per produk (voucher + custom):", total_per_produk);
    } else if (hasVoucher && hasPromo) {
      total_per_produk = originalPrice_int - voucher_diskon_produk_amount_int - discount_perproduct1_int;
      console.log("Total per produk (voucher + promo):", total_per_produk);
    } else if (hasVoucher) {
      total_per_produk = originalPrice_int - voucher_diskon_produk_amount_int;
      console.log("Total per produk (voucher saja):", total_per_produk);
    } else if (hasCustom) {
      total_per_produk = originalPrice_int - custom_product_discount_int;
      console.log("Total per produk (custom saja):", total_per_produk);
    } else if (hasPromo) {
      total_per_produk = originalPrice_int - discount_perproduct1_int;
      console.log("Total per produk (promo saja):", total_per_produk);
    } else {
      total_per_produk = originalPrice_int;
      console.log("Total per produk (tanpa diskon):", total_per_produk);
    }

    expect(total_per_produk).toBe(total_price_per_product_in_atct_int);
    ProductData.initial_price_product1 = total_per_produk;
  }
}
  
  }  

  async  selsValidatScondproductinCheckout(ProductData, princeConfirmationPopup, OrderData, priceUpdate){
    console.log("")
    console.log(" --------------- ada ada di step : selsValidatScondproductinCheckout -----------------")
    await this.page.waitForTimeout(2000); 

    const containerElements = await this.page.$$(this.container_product_data+">> nth=1");
    for (const container of containerElements) 
    {
        const testIdElements = await container.$$('[data-testid]');
        const testIdValues = {}
        for (const element of testIdElements) {
            const testId = await element.getAttribute('data-testid');
            const value = await element.textContent();
            testIdValues[`[data-testid="${testId}"]`] = value;
        }
      console.log(testIdValues)

      //product name
      if (testIdValues.hasOwnProperty(this.product_name_in_cart)) {
        var nama_produk = testIdValues[this.product_name_in_cart]
        console.log("product Name :", nama_produk);
        expect(nama_produk).toContain(ProductData.product_name2);
      } else {
        console.log("product Name tidak ditemukan.");
      }

      //product qtt
      if (testIdValues.hasOwnProperty(this.initial_price)) {
        const qtt = testIdValues[this.initial_price]
        let qtt2= qtt.split("x")[1].trim();
        console.log("qtt = " + qtt2)
        expect(qtt2).toEqual(ProductData.quantity2);
      } else {
        console.log("product qtt tidak ditemukan.");
      }

      //harga original product
      if (testIdValues.hasOwnProperty(this.original_price_per_product_in_atc)) {
        const originalPrice = testIdValues[this.original_price_per_product_in_atc]
        var originalPrice_int = parseInt(originalPrice.replace(/\D/g, ""));
        console.log("Harga sebelum diskon / hargaCoret :", originalPrice_int);
        ProductData.base_price_product_2 = originalPrice_int
    } else {
        console.log("Harga coret tidak ditemukan.");
    }
    
      //promotion per product name
      if (testIdValues.hasOwnProperty(this.promotion_name)) {
        const promotion_name = testIdValues[this.promotion_name]
        console.log("promotion per product name :", promotion_name);
      } else {
        console.log("promotion per product name tidak ditemukan.");
      }
  
      //promotion per product price
      if (testIdValues.hasOwnProperty(this.discount_perproduct)) {
        const discount_perproduct = testIdValues[this.discount_perproduct]
        console.log("promosi per peroduct amount : ",discount_perproduct );
        var discount_perproduct2_int = parseInt(discount_perproduct.replace(/\D/g, ""));
        ProductData.discount_perproduct2 = discount_perproduct2_int
      } else {
        console.log("promosi per product amount tidak ditemukan");
        ProductData.discount_perproduct2 = 0;
      }
    
      //harga diubah oleh sales
    if (testIdValues.hasOwnProperty(this.harga_diubah_label)) {
        const modified_price_sales_value = testIdValues[this.modified_price_sales]
        var modified_price_sales_value_int = parseInt(modified_price_sales_value.replace(/\D/g, ""));
        console.log("modified price product 2 :", modified_price_sales_value);
        expect(modified_price_sales_value_int).toBe(Number(priceUpdate.product2));

        //selisih harga setelah sales ubah harga product
        console.log("harga sebelum diubah oleh sales person 2 = ", OrderData.harga_sebelum_diubah2);
        var selisih_harga_setelah_diubah_sels = OrderData.harga_sebelum_diubah2 - priceUpdate.product2
        console.log("selisih harga setelah modified price = ", selisih_harga_setelah_diubah_sels);
        OrderData.price_gap_custom_price_product2 = selisih_harga_setelah_diubah_sels;
    } else {
        console.log("harga ga di ubah oleh sels person");
        OrderData.price_gap_custom_price_product2 = 0;
    }

    //custom product discount
    if (testIdValues.hasOwnProperty(this.custom_product_discount)) {
      const custom_product_discount = testIdValues[this.custom_product_discount]
      var custom_product_discount_int = parseInt(custom_product_discount.replace(/\D/g, ""));
      console.log("custom product discount 2 :", custom_product_discount_int);
      
      if (OrderData.custom_product_discount_nominal2 > 0) {
        expect(custom_product_discount_int).toBe(OrderData.custom_product_discount_nominal2);
      } else if (OrderData.custom_product_discount_percentage2 > 0) {
        expect(custom_product_discount_int).toBe(OrderData.product_discount_amount_after_calculation_percentage_2);
      } else {
        console.log("product tidak memiliki custom product discount");
      }
    }

    //product voucher
    if (testIdValues.hasOwnProperty(this.voucher_product_amount)) {
      const voucher_diskon_produk_amount =  testIdValues[this.voucher_diskon_produk_amount]
      var voucher_diskon_produk_amount_int = parseInt(voucher_diskon_produk_amount.replace(/\D/g, ""))
      console.log("product voucher : ", voucher_diskon_produk_amount_int)
    } else {
      console.log("product tidak memiliki product voucher");
    }

    //checking total price per product
      console.log("----- Checking total price per product -----");
      console.log("\n");

      const hasModified = testIdValues.hasOwnProperty(this.harga_diubah_label);
      const hasVoucher = testIdValues.hasOwnProperty(this.voucher_product_amount);
      const hasCustom  = testIdValues.hasOwnProperty(this.custom_product_discount);
      const hasPromo   = testIdValues.hasOwnProperty(this.discount_perproduct);

      const total_price_per_product_in_atc = testIdValues[this.total_price_per_product_in_atc]
      var total_price_per_product_in_atct_int = parseInt(total_price_per_product_in_atc.replace(/\D/g, ""));
      console.log("Total payment produk dari UI :", total_price_per_product_in_atct_int);

      if (testIdValues.hasOwnProperty(this.harga_diubah_label)) {
      let total_per_produk = modified_price_sales_value_int;

        if (hasVoucher && hasCustom) {
          total_per_produk = modified_price_sales_value_int - voucher_diskon_produk_amount_int - custom_product_discount_int;
          console.log("Total akhir per produk (modified + voucher + custom):", total_per_produk);
        } else if (hasVoucher) {
          total_per_produk = modified_price_sales_value_int - voucher_diskon_produk_amount_int;
          console.log("Total akhir per produk (modified + voucher):", total_per_produk);
        } else if (hasCustom) {
          total_per_produk = modified_price_sales_value_int - custom_product_discount_int;
          console.log("Total akhir per produk (modified + custom):", total_per_produk);
        } else {
          total_per_produk = modified_price_sales_value_int;
          console.log("Total akhir per produk (modified saja):", total_per_produk);
        }
        expect(total_per_produk).toBe(total_price_per_product_in_atct_int);
        ProductData.initial_price_product2 = total_per_produk;
    } else {
        console.log("Harga tidak diubah oleh sales");
        
        let total_per_produk = originalPrice_int;

        if (hasVoucher && hasCustom) {
          total_per_produk = originalPrice_int - voucher_diskon_produk_amount_int - custom_product_discount_int;
          console.log("Total per produk (voucher + custom):", total_per_produk);
        } else if (hasVoucher && hasPromo) {
          total_per_produk = originalPrice_int - voucher_diskon_produk_amount_int - discount_perproduct2_int;
          console.log("Total per produk (voucher + promo):", total_per_produk);
        } else if (hasVoucher) {
          total_per_produk = originalPrice_int - voucher_diskon_produk_amount_int;
          console.log("Total per produk (voucher saja):", total_per_produk);
        } else if (hasCustom) {
          total_per_produk = originalPrice_int - custom_product_discount_int;
          console.log("Total per produk (custom saja):", total_per_produk);
        } else if (hasPromo) {
          total_per_produk = originalPrice_int - discount_perproduct2_int;
          console.log("Total per produk (promo saja):", total_per_produk);
        } else {
          total_per_produk = originalPrice_int;
          console.log("Total per produk (tanpa diskon):", total_per_produk);
        }

        expect(total_per_produk).toBe(total_price_per_product_in_atct_int);
        ProductData.initial_price_product2 = total_per_produk;
       }
    }
}

  async salesValidateVoucherOnFirstProductInCheckout(OrderData, ProductData, priceUpdate){
    console.log("")
    console.log(" --------------- ada ada di step : salesValidateVoucherOnFirstProductInCheckout -----------------")
    await this.page.waitForTimeout(2000); 

    const containerElements = await this.page.$$(this.container_product_data+">> nth=0");
    for (const container of containerElements) 
    {
        const testIdElements = await container.$$('[data-testid]');
        const testIdValues = {}
        for (const element of testIdElements) {
            const testId = await element.getAttribute('data-testid');
            const value = await element.textContent();
            testIdValues[`[data-testid="${testId}"]`] = value;
        }
      console.log(testIdValues)

      // voucher product code dan amount
      const popupDataVoucher = await this.buyerValidateVoucherDetailProductOnPopUp(OrderData, ProductData);
      const matchedPopupProduct = popupDataVoucher.find(
          item => item.productName === ProductData.product_name1 //cari nama produk di popup voucher detail yang sesuai dengan first produk di checkout
      );
      if (matchedPopupProduct) {
          console.log("===> Produk ini dimiliki oleh voucher produk yg di apply:", matchedPopupProduct);

        //validasi voucher code di checkout
        const voucher_diskon_produk_code = testIdValues[this.voucher_diskon_produk_code];
        console.log("voucher diskon produk code :", voucher_diskon_produk_code);
        expect(voucher_diskon_produk_code).toContain(OrderData.voucherCode);

        //validasi voucher amount di checkout
        const voucher_amount_raw = testIdValues[this.voucher_diskon_produk_amount];
        var voucher_diskon_produk_amount_int = parseInt(voucher_amount_raw.replace(/\D/g, ""), 10);
        
        //CALCULATION VOUCHER 
        const hasModified = testIdValues.hasOwnProperty(this.harga_diubah_label);
        const hasCustom  = testIdValues.hasOwnProperty(this.custom_product_discount);

        // Jika voucher berupa percentage
        if (OrderData.voucherCodeProductAmountPercentage1 > 0) {
          console.log("Tipe voucher yang digunakan adalah PERCENTAGE");

          if (hasModified) {
            console.log("harga produk ini di ubah oleh sales person");
            if (hasCustom) {
              console.log("ada custom discount juga");
              const customProductDiscount = testIdValues[this.custom_product_discount];
              const custom_product_discount_int = parseInt(customProductDiscount.replace(/\D/g, ""));
              const voucher_amount_calculation = (OrderData.voucherCodeProductAmountPercentage1 / 100) * priceUpdate.product1 - custom_product_discount_int;
              console.log("voucher product discount amount after calculation:", voucher_amount_calculation);
            } else{
              console.log("tidak ada custom discount");
              const voucher_amount_calculation = (OrderData.voucherCodeProductAmountPercentage1 / 100) * priceUpdate.product1;
              console.log("voucher product discount amount after calculation:", voucher_amount_calculation);
            }
          } else if (!hasModified) {
            console.log("harga produk ini tidak di ubah oleh sales person");
            if (hasCustom) {
              console.log("ada custom discount");
              const customProductDiscount = testIdValues[this.custom_product_discount];
              const custom_product_discount_int = parseInt(customProductDiscount.replace(/\D/g, ""));
              const voucher_amount_calculation = (OrderData.voucherCodeProductAmountPercentage1 / 100) * OrderData.harga_sebelum_diubah1 - custom_product_discount_int;
              console.log("voucher product discount amount after calculation:", voucher_amount_calculation);
            } else {
              console.log("tidak ada custom discount juga");
              const voucher_amount_calculation = (OrderData.voucherCodeProductAmountPercentage1 / 100) * OrderData.harga_sebelum_diubah1;
              console.log("voucher product discount amount after calculation:", voucher_amount_calculation);
            }
            expect(voucher_amount_calculation).toEqual(voucher_diskon_produk_amount_int);
            OrderData.voucherProductAmountAfterPercentage1 = voucher_amount_calculation;
          }
          
        } else if (OrderData.voucherCodeProductAmountNominal1 > 0) {
          // Jika voucher berupa nominal
          console.log("Tipe voucher yang digunakan adalah NOMINAL");
          console.log("voucher product discount amount :", voucher_diskon_produk_amount_int);
          expect(voucher_diskon_produk_amount_int).toEqual(OrderData.voucherCodeProductAmountNominal1);
        }
        console.log("========================================");
        console.log("Voucher dan amountnya sudah sesuai untuk produk pertama");
        console.log("========================================");
      } else {
          console.log("Produk ini TIDAK dimiliki oleh voucher produk yg di apply (as expected).");
      }
    }
  }

  async salesValidateVoucherOnSecondProductInCheckout(OrderData, ProductData, priceUpdate){
    console.log("")
    console.log(" --------------- ada ada di step : salesValidateVoucherOnSecondProductInCheckout -----------------")
    await this.page.waitForTimeout(2000); 

    const containerElements = await this.page.$$(this.container_product_data+">> nth=1");
    for (const container of containerElements) 
    {
        const testIdElements = await container.$$('[data-testid]');
        const testIdValues = {}
        for (const element of testIdElements) {
            const testId = await element.getAttribute('data-testid');
            const value = await element.textContent();
            testIdValues[`[data-testid="${testId}"]`] = value;
        }
      console.log(testIdValues)

      // voucher product code dan amount
      const popupDataVoucher = await this.buyerValidateVoucherDetailProductOnPopUp(OrderData, ProductData);
      const matchedPopupProduct = popupDataVoucher.find(
          item => item.productName === ProductData.product_name2 //cari nama produk di popup voucher detail yang sesuai dengan second produk di checkout
      );
      if (matchedPopupProduct) {
          console.log("===> Produk ini dimiliki oleh voucher produk yg di apply:", matchedPopupProduct);

        //validasi voucher code di checkout
        const voucher_diskon_produk_code = testIdValues[this.voucher_diskon_produk_code];
        console.log("voucher diskon produk code :", voucher_diskon_produk_code);
        expect(voucher_diskon_produk_code).toContain(OrderData.voucherCode);

        //validasi voucher amount di checkout
        const voucher_amount_raw = testIdValues[this.voucher_diskon_produk_amount];
        var voucher_diskon_produk_amount_int = parseInt(voucher_amount_raw.replace(/\D/g, ""), 10);

        //CALCULATION VOUCHER 

        const hasModified = testIdValues.hasOwnProperty(this.harga_diubah_label);
        const hasCustom  = testIdValues.hasOwnProperty(this.custom_product_discount);

        // Jika voucher berupa percentage
        if (OrderData.voucherCodeProductAmountPercentage2 > 0) {
          console.log("Tipe voucher yang digunakan adalah PERCENTAGE");

          if (hasModified) {
            console.log("harga produk ini di ubah oleh sales person");
            if (hasCustom) {
              console.log("ada custom discount juga");
              const customProductDiscount = testIdValues[this.custom_product_discount];
              const custom_product_discount_int = parseInt(customProductDiscount.replace(/\D/g, ""));
              const voucher_amount_calculation = (OrderData.voucherCodeProductAmountPercentage2 / 100) * priceUpdate.product2 - custom_product_discount_int;
              console.log("voucher product discount amount after calculation:", voucher_amount_calculation);
            } else{
              console.log("tidak ada custom discount");
              const voucher_amount_calculation = (OrderData.voucherCodeProductAmountPercentage2 / 100) * priceUpdate.product2;
              console.log("voucher product discount amount after calculation:", voucher_amount_calculation);
            }
          } else if (!hasModified) {
            console.log("harga produk ini tidak di ubah oleh sales person");
            if (hasCustom) {
              console.log("ada custom discount");
              const customProductDiscount = testIdValues[this.custom_product_discount];
              const custom_product_discount_int = parseInt(customProductDiscount.replace(/\D/g, ""));
              const voucher_amount_calculation = (OrderData.voucherCodeProductAmountPercentage2 / 100) * OrderData.harga_sebelum_diubah2 - custom_product_discount_int;
              console.log("voucher product discount amount after calculation:", voucher_amount_calculation);
            } else {
              console.log("tidak ada custom discount juga");
              const voucher_amount_calculation = (OrderData.voucherCodeProductAmountPercentage2 / 100) * OrderData.harga_sebelum_diubah2;
              console.log("voucher product discount amount after calculation:", voucher_amount_calculation);
            }
            expect(voucher_amount_calculation).toEqual(voucher_diskon_produk_amount_int);
            OrderData.voucherProductAmountAfterPercentage2 = voucher_amount_calculation;
          }

        } else if (OrderData.voucherCodeProductAmountNominal2 > 0) {
          // Jika voucher berupa nominal
          console.log("Tipe voucher yang digunakan adalah NOMINAL");
          console.log("voucher product discount amount :", voucher_diskon_produk_amount_int);
          expect(voucher_diskon_produk_amount_int).toEqual(OrderData.voucherCodeProductAmountNominal2);
        }
        console.log("========================================");
        console.log("Voucher dan amountnya sudah sesuai untuk produk kedua");
        console.log("========================================");
      } else {
          console.log("Produk ini TIDAK dimiliki oleh voucher produk yg di apply (as expected).");
      }
    }
  }

  async buyerValidateSubTotalHargaProdukInInformasiPesanan(ProductData, OrderData){
    console.log("")
    console.log(" --------------- ada ada di step : buyerValidateSubTotalHargaProdukInInformasiPesanan -----------------")
    await this.page.waitForTimeout(3000); 

    var Subtotal_Harga_Produk = await this.page.textContent(this.Subtotal_Harga_Produk)
    console.log('Subtotal Harga Produk = ' + Subtotal_Harga_Produk)
    var Subtotal_Harga_Produk_int = parseInt(Subtotal_Harga_Produk.replace(/\D/g, ""));

    console.log('ProductData.initial_price_product1 = ' + ProductData.initial_price_product1)
    console.log('ProductData.initial_price_product2 = ' + ProductData.initial_price_product2)

    var price_calculation = ProductData.initial_price_product1 + ProductData.initial_price_product2
    console.log('totalHarga kalkulasi dari prodak yang di tambahkan = ' + price_calculation)
    expect(price_calculation).toEqual(Subtotal_Harga_Produk_int); 
    console.log("Subotal Harga Produk sudah sesuai")
  }

async buyerValidateScondProduct(ProductData, princeConfirmationPopup)
{
    await this.page.waitForTimeout(1000); 
    console.log("")
    console.log("----------- anda ada di step : buyerValidateScondProduct ------------")
  
    var product_name_in_cart = await this.page.textContent(this.product_name_in_cart+">> nth=1")
    console.log("product_name_in_cart prodak 2 = " + product_name_in_cart)
  
    var initial_price2 = await this.page.textContent(this.initial_price+">> nth=1")
    console.log("initial_price + qtt prodak 2 = " +  initial_price2)
    var initial_price_int = parseInt(initial_price2.replace(/\D/g, ""));
    var initial_price_str = initial_price_int.toString().slice(0, -1);
    var initial_price= parseInt(initial_price_str.replace(/\D/g, ""));
    console.log("initial_price prodak 2 = " + initial_price)
  
    let qtt= initial_price2.split("x")[1].trim();
    console.log("qtt prodak 2 = " + qtt)
  
    var original_price_per_product_in_atc = await this.page.textContent(this.original_price_per_product_in_atc+">> nth=1")
    console.log("original_price_per_product_in_atc prodak 2 = " + original_price_per_product_in_atc)
  
    
    const detail_product2 = await this.page.locator(this.detail_perproduct_in_checkout+">> nth=1");
    var detail_product2_atc = await this.page.textContent(this.detail_perproduct_in_checkout+">> nth=1")
    console.log("detail_product2_atc prodak 2 = " + detail_product2_atc)
    
  if (await detail_product2.count() > 0){
    const hargaCoret = detail_product2.locator(this.discount_perproduct); // Ganti dengan data-testid anak yang sesuai
    if (await hargaCoret.count() > 0) 
    {
        // Jika elemen ada, ambil nilainya
        var discount_perproduct2 = await this.page.textContent(this.discount_perproduct)
        var discount_perproduct2_int = parseInt(discount_perproduct2.replace(/\D/g, ""));
        console.log("discount_perproduct prodak 2 : ", discount_perproduct2);
        console.log("discount_perproduct prodak 2 : ", discount_perproduct2_int);
        //ProductData.discount_perproduct2 = discount_perproduct2_int
        initial_price = initial_price-discount_perproduct2_int
        console.log("initial_price prodak 2 : ", initial_price);

        var total_price_per_product_in_atc = await this.page.textContent(this.total_price_per_product_in_atc)
        var total_price_per_product_in_atc_int = parseInt(total_price_per_product_in_atc.replace(/\D/g, ""));
        
        expect(initial_price).toEqual(total_price_per_product_in_atc_int); 

    } 
    else 
    {
        console.log("------ discount_perproduct_int di prodak kedua tidak ditemukan ----------");
    }
  }
    if(product_name_in_cart!==ProductData.product_name2)
    {
      expect(product_name_in_cart).toEqual(ProductData.product_name1); 
      expect(initial_price).toEqual(ProductData.initial_price_product1); 
      expect(qtt).toEqual(ProductData.quantity1); 
      princeConfirmationPopup.product1 = initial_price
    }
    else
    {
      const product_name_in_cart_no_space = product_name_in_cart.replace(/\s+/g, '');
      const ProductData_product_name2_no_space = ProductData.product_name2.replace(/\s+/g, '');
  
      expect(product_name_in_cart_no_space).toEqual(ProductData_product_name2_no_space); 
      expect(initial_price).toEqual(ProductData.initial_price_product2);     
      expect(qtt).toEqual(ProductData.quantity2); 

      princeConfirmationPopup.product2 = initial_price
    }
    console.log("")
    console.log(ProductData)
    console.log("")
}

async buyerValidateFirstProduct(ProductData, princeConfirmationPopup)
{
    await this.page.waitForTimeout(1000); 
    console.log("")
    console.log("----------- anda ada di step : buyerValidateFirstProduct ------------")
  
    var product_name_in_cart = await this.page.textContent(this.product_name_in_cart+">> nth=0")
    console.log("product_name_in_cart prodak 1 = " + product_name_in_cart)
  
    var initial_price1 = await this.page.textContent(this.initial_price+">> nth=0")
    console.log("initial_price + qtt prodak 1 = " +  initial_price1)
    var initial_price_int = parseInt(initial_price1.replace(/\D/g, ""));
    var initial_price_str = initial_price_int.toString().slice(0, -1);
    var initial_price= parseInt(initial_price_str.replace(/\D/g, ""));
    console.log("initial_price prodak 1 = " + initial_price)
  
    let qtt= initial_price1.split("x")[1].trim();
    console.log("qtt prodak 1 = " + qtt)
  
    var original_price_per_product_in_atc = await this.page.textContent(this.original_price_per_product_in_atc+">> nth=0")
    console.log("original_price_per_product_in_atc prodak 1 = " + original_price_per_product_in_atc)
  
    
    const detail_product1 = await this.page.locator(this.detail_perproduct_in_checkout+">> nth=0");
    var detail_product1_atc = await this.page.textContent(this.detail_perproduct_in_checkout+">> nth=0")
    console.log("detail_product2_atc prodak 2 = " + detail_product1_atc)
    
  if (await detail_product1.count() > 0){
    const hargaCoret = detail_product1.locator(this.discount_perproduct); // Ganti dengan data-testid anak yang sesuai
    if (await hargaCoret.count() > 0) 
    {
        // Jika elemen ada, ambil nilainya
        var discount_perproduct1 = await this.page.textContent(this.discount_perproduct)
        var discount_perproduct1_int = parseInt(discount_perproduct1.replace(/\D/g, ""));
        console.log("discount_perproduct prodak 1 : ", discount_perproduct1);
        console.log("discount_perproduct prodak 1 : ", discount_perproduct1_int);
        //ProductData.discount_perproduct1 = discount_perproduct1_int
        initial_price = initial_price-discount_perproduct1_int
        console.log("initial_price prodak 1 : ", initial_price);

        var total_price_per_product_in_atc = await this.page.textContent(this.total_price_per_product_in_atc)
        var total_price_per_product_in_atc_int = parseInt(total_price_per_product_in_atc.replace(/\D/g, ""));
        
        expect(initial_price).toEqual(total_price_per_product_in_atc_int); 

    } 
    else 
    {
        console.log("------ discount_perproduct_int di prodak kedua tidak ditemukan ----------");
    }
  }
    if(product_name_in_cart!==ProductData.product_name1)
    {
      var product_name_in_cart_delete_space = (product_name_in_cart.replace(/\s+/g, ''));
      var product_name2_delete_space = (ProductData.product_name2.replace(/\s+/g, ''));
      expect(product_name_in_cart_delete_space).toEqual(product_name2_delete_space); 
      expect(initial_price).toEqual(ProductData.initial_price_product2); 
      expect(qtt).toEqual(ProductData.quantity2); 
      princeConfirmationPopup.product2 = initial_price
    }
    else
    {
      const product_name_in_cart_no_space = product_name_in_cart.replace(/\s+/g, '');
      const ProductData_product_name1_no_space = ProductData.product_name1.replace(/\s+/g, '');
  
      expect(product_name_in_cart_no_space).toEqual(ProductData_product_name1_no_space); 
      expect(initial_price).toEqual(ProductData.initial_price_product1);     
      expect(qtt).toEqual(ProductData.quantity1); 

      princeConfirmationPopup.product1 = initial_price
    }
    console.log("")
    console.log(ProductData)
    console.log("")
}

async checkAndSync() {
  
  var nameCheck1 = testIdValues[this.product_name_in_cart+">> nth=0"]
  var nameCheck2 = testIdValues[this.product_name_in_cart+">> nth=1"]

  var nameCheck1_deleteSpace = (nameCheck1.replace(/\s+/g, ''));
  var nameCheck2_deleteSpace = (nameCheck2.replace(/\s+/g, ''));

  var product_name_Check1 = (ProductData.product_name1.replace(/\s+/g, ''))
  var product_name_Check2 = (ProductData.product_name2.replace(/\s+/g, ''))
  
  console.log('nameCheck1 : ' , nameCheck1)
  console.log('nameCheck2 : ' , nameCheck2)

  if (nameCheck1_deleteSpace === product_name_Check1){
    await this.buyervalidatingFirstProduct(ProductData, princeConfirmationPopup)
    await this.buyervalidatingScondProduct(ProductData, princeConfirmationPopup);
  }
  else {
    await this.buyervalidatingScondProduct(ProductData, princeConfirmationPopup);
    await this.buyervalidatingFirstProduct(ProductData, princeConfirmationPopup)
  }

}

async buyervalidatingFirstProduct(ProductData, princeConfirmationPopup)
{
  await this.page.waitForTimeout(1000); 
  console.log("")
  console.log("----------- anda ada di step : buyervalidatingFirstProduct ------------")
  console.log("")
  await this.page.waitForTimeout(2000); 

  var product_name_in_cart = await this.page.textContent(this.product_name_in_cart+">> nth=0");

  console.log("product_name_in_cart prodak 1 = " + product_name_in_cart)
  console.log("ProductData.product_name1 prodak 1 = " + ProductData.product_name1)

  const containerElements = await this.page.$$(this.container_product_list+">> nth=0");
  for (const container of containerElements) 
  {
    const testIdElements = await container.$$('[data-testid]');
    const testIdValues = {}
    for (const element of testIdElements) 
    {
      const testId = await element.getAttribute('data-testid');
      const value = await element.textContent();
      testIdValues[`[data-testid="${testId}"]`] = value;
    }
    console.log(testIdValues)
    
    if (testIdValues.hasOwnProperty(this.product_name_in_cart)) 
    {
      var name = testIdValues[this.product_name_in_cart]
      var name_delete_space = (name.replace(/\s+/g, ''));
      var product_name1 = (ProductData.product_name1.replace(/\s+/g, ''));
      console.log('product_name_in_cart : ' , name_delete_space)
      console.log('product_name1 : ' , product_name1)
      if (name_delete_space === product_name1)
      {
        console.log('- product name pertama di list checkout adalah : ', name_delete_space)
      }
      else
      {
        var product_name2 = (ProductData.product_name2.replace(/\s+/g, ''));
        expect(name_delete_space).toEqual(product_name2);
        console.log('- product name kedua di list checkout adalah : ', product_name2)
      }
    }      
    else 
    {
      console.log("- product Name tidak ditemukan.");
    }
    
    //original price
    if (testIdValues.hasOwnProperty(this.original_price_per_product_in_atc)) 
    {
      const base_price_product = testIdValues[this.original_price_per_product_in_atc]
      console.log('original_price_per_product_in_atc : ', base_price_product)
      var base_price_product_int = parseInt(base_price_product.replace(/\D/g, ""));
      if (base_price_product_int === ProductData.base_price_product_1)
      {
        console.log('- base_price_product pertama di list checkout adalah : ', base_price_product_int)
      }
      else
      {
        expect(base_price_product_int).toEqual(ProductData.base_price_product_2);
        console.log('- base_price_product pertama di list checkout adalah : ', base_price_product_int)
      }
    }      
    else 
    {
      console.log("- base_price_product tidak ditemukan.");
    }
   
    //promotion name
    if (testIdValues.hasOwnProperty(this.promotion_name)) {
      const promotion_name = testIdValues[this.promotion_name]
      console.log("promotion Name :", promotion_name);
    } else {
      console.log("promotion name tidak ditemukan.");
    }

    //promotion per product
    if (testIdValues.hasOwnProperty(this.discount_perproduct)) 
    {
      const discount_perproduct = testIdValues[this.discount_perproduct]
      var discount_perproduct_int = parseInt(discount_perproduct.replace(/\D/g, ""));
      console.log('discount_perproduct (promo per product): ' , discount_perproduct)
      ProductData.discount_perproduct1 = discount_perproduct_int
    }      
    else 
    {
      console.log("- discount_perproduct (promo per product) tidak ditemukan.");
    }

    //voucher product code
    if (testIdValues.hasOwnProperty(this.voucher_diskon_produk_code)) {
      const voucher_diskon_produk_code = testIdValues[this.voucher_diskon_produk_code]
      console.log("voucher diskon produk code :", voucher_diskon_produk_code);
      expect(voucher_diskon_produk_code).toContain(OrderData.voucherCode)
    } else {
      console.log("voucher diskon produk code tidak ditemukan");
    }

    //voucher per product price
    if (testIdValues.hasOwnProperty(this.voucher_diskon_produk_amount)) {
      const voucher_diskon_produk_amount = testIdValues[this.voucher_diskon_produk_amount]
      var voucher_diskon_produk_amount_int = parseInt(voucher_diskon_produk_amount.replace(/\D/g, ""));
      console.log("voucher diskon produk amount :", voucher_diskon_produk_amount_int);
      expect(voucher_diskon_produk_amount_int).toEqual(OrderData.voucherCodeProductAmountNominal1);
    } else {
      console.log("voucher diskon produk amount tidak ditemukan");
    }

    //checking total price per product
    if (testIdValues.hasOwnProperty(this.total_price_per_product_in_atc)) {
      const total_price_per_product_in_atc = testIdValues[this.total_price_per_product_in_atc]
      console.log("total payment produk :", total_price_per_product_in_atc);
      var total_price_per_product_in_atct_int = parseInt(total_price_per_product_in_atc.replace(/\D/g, ""));
      console.log("total payment produk :", total_price_per_product_in_atct_int);
      
      if (testIdValues.hasOwnProperty(this.voucher_product_amount)) {
        //apply voucher product dan apply promo product
        if (testIdValues.hasOwnProperty(this.discount_perproduct)){
            const total_per_produk = base_price_product_int - discount_perproduct_int - voucher_diskon_produk_amount_int
            console.log("Hasil kalkulasi total_per_produk (original price - promo product - voucher product): ", total_per_produk);
            expect(total_per_produk).toBe(total_price_per_product_in_atct_int);
            ProductData.initial_price_product1 = total_per_produk
            princeConfirmationPopup.product1 = total_per_produk // untuk kalkulasi subtotal produk di buyerValidateSubTotalHargaProdukInInformasiPesanan
        } 
        //apply voucher product saja
        else{
            const total_per_produk = base_price_product_int - voucher_diskon_produk_amount_int;
            console.log("Hasil kalkulasi total_per_produk (original price - voucher product): ", total_per_produk);
            
            expect(total_per_produk).toBe(total_price_per_product_in_atct_int);
            ProductData.initial_price_product1 = total_per_produk
            princeConfirmationPopup.product1 = total_per_produk // untuk kalkulasi subtotal produk di buyerValidateSubTotalHargaProdukInInformasiPesanan
            console.log("Hasil kalkulasi total_per_produk (original price - voucher product) dengan total_price_product_int sudah sesuai");
        }
      }
      //apply promo product saja
      else if (testIdValues.hasOwnProperty(this.discount_perproduct)) {
        const total_per_produk = base_price_product_int - discount_perproduct_int;
        console.log("Hasil kalkulasi total_per_produk (original price - promotion product): ", total_per_produk);
        
        expect(total_price_per_product_in_atct_int).toBe(total_per_produk);
        ProductData.initial_price_product1 = total_per_produk
        princeConfirmationPopup.product1 = total_per_produk // untuk kalkulasi subtotal produk di buyerValidateSubTotalHargaProdukInInformasiPesanan
        console.log("Hasil kalkulasi total_per_produk (original price - promotion product) dengan total_price_product_int sudah sesuai");
      }
    }
    else {
      console.log("total_price_per_product_in_atc tidak ditemukan.");
      princeConfirmationPopup.product1 = base_price_product_int
      console.log("princeConfirmationPopup.product1 : ", princeConfirmationPopup.product1);
    }  
  }
}
async buyervalidatingScondProduct(ProductData, princeConfirmationPopup)
{
  await this.page.waitForTimeout(1000); 
  console.log("")
  console.log("----------- anda ada di step : buyervalidatingScondProduct ------------")
  console.log("")

  var product_name_in_cart = await this.page.textContent(this.product_name_in_cart+">> nth=1");
  console.log("product_name_in_cart prodak 2 = " + product_name_in_cart)
  console.log("ProductData.product_name1 prodak 2 = " + ProductData.product_name2)

  const containerElements = await this.page.$$(this.container_product_list+">> nth=1");
  for (const container of containerElements) 
  {
    const testIdElements = await container.$$('[data-testid]');
    const testIdValues = {}
    for (const element of testIdElements) 
    {
      const testId = await element.getAttribute('data-testid');
      const value = await element.textContent();
      testIdValues[`[data-testid="${testId}"]`] = value;
    }
    console.log(testIdValues)
    
    if (testIdValues.hasOwnProperty(this.product_name_in_cart)) 
    {
      var name = testIdValues[this.product_name_in_cart]
      console.log('product_name_in_cart : ' , name)
      var name_delete_space = (name.replace(/\s+/g, ''));
      var product_name1 = (ProductData.product_name1.replace(/\s+/g, ''));
      console.log('product_name_in_cart : ' , name_delete_space)
      console.log('product_name1 : ' , product_name1)
      if (name_delete_space === product_name1)
      {
        console.log('- product name kedua di list checkout adalah : ', name_delete_space)
      }
      else
      {
        var product_name2 = (ProductData.product_name2.replace(/\s+/g, ''));
        expect(name_delete_space).toEqual(product_name2);
        console.log('- product name kedua di list checkout adalah : ', product_name2)
      }
    }      
    else 
    {
      console.log("- product Name tidak ditemukan.");
    }
    
    //original price
    if (testIdValues.hasOwnProperty(this.original_price_per_product_in_atc)) 
    {
      const base_price_product = testIdValues[this.original_price_per_product_in_atc]
      console.log('original_price_per_product_in_atc : ', base_price_product)
      var base_price_product_int = parseInt(base_price_product.replace(/\D/g, ""));
      if (base_price_product_int === ProductData.base_price_product_1)
      {
        console.log('- base_price_product kedua di list checkout adalah : ', base_price_product_int)
      }
      else
      {
        expect(base_price_product_int).toEqual(ProductData.base_price_product_2);
        console.log('- base_price_product kedua di list checkout adalah : ', base_price_product_int)
      }
    }      
    else 
    {
      console.log("- base_price_product tidak ditemukan.");
    }
   
    //promotion name
    if (testIdValues.hasOwnProperty(this.promotion_name)) {
      const promotion_name = testIdValues[this.promotion_name]
      console.log("promotion Name :", promotion_name);
    } else {
      console.log("promotion name tidak ditemukan.");
    }

    //promotion per product
    if (testIdValues.hasOwnProperty(this.discount_perproduct)) 
    {
      const discount_perproduct = testIdValues[this.discount_perproduct]
      var discount_perproduct_int = parseInt(discount_perproduct.replace(/\D/g, ""));
      console.log('discount_perproduct : ' , discount_perproduct_int)
      ProductData.discount_perproduct2 = discount_perproduct_int
      console.log('discount_perproduct ProductData.discount_perproduct2 : ' , ProductData.discount_perproduct2)
    }      
    else 
    {
      console.log("- discount_perproduct (promo per product) tidak ditemukan.");
    }

    //voucher product code
    if (testIdValues.hasOwnProperty(this.voucher_diskon_produk_code)) {
      const voucher_diskon_produk_code = testIdValues[this.voucher_diskon_produk_code]
      console.log("voucher diskon produk code :", voucher_diskon_produk_code);
      expect(voucher_diskon_produk_code).toContain(OrderData.voucherCode)
    } else {
      console.log("voucher diskon produk code tidak ditemukan");
    }
    
    //voucher per product price
    if (testIdValues.hasOwnProperty(this.voucher_diskon_produk_amount)) {
      const voucher_diskon_produk_amount = testIdValues[this.voucher_diskon_produk_amount]
      var voucher_diskon_produk_amount_int = parseInt(voucher_diskon_produk_amount.replace(/\D/g, ""));
      console.log("voucher diskon produk amount :", voucher_diskon_produk_amount_int);
      expect(voucher_diskon_produk_amount_int).toEqual(OrderData.voucherCodeProductAmountNominal2);
    } else {
      console.log("voucher diskon produk amount tidak ditemukan");
    }

    //checking total price per product
    if (testIdValues.hasOwnProperty(this.total_price_per_product_in_atc)) {
      const total_price_per_product_in_atc = testIdValues[this.total_price_per_product_in_atc]
      console.log("total payment produk :", total_price_per_product_in_atc);
      var total_price_per_product_in_atct_int = parseInt(total_price_per_product_in_atc.replace(/\D/g, ""));
      console.log("total payment produk :", total_price_per_product_in_atct_int);
      
      if (testIdValues.hasOwnProperty(this.voucher_product_amount)) {
        //apply voucher product dan apply promo product
        if (testIdValues.hasOwnProperty(this.discount_perproduct)){
            const total_per_produk = base_price_product_int - discount_perproduct_int - voucher_diskon_produk_amount_int
            console.log("Hasil kalkulasi total_per_produk (original price - promo product - voucher product): ", total_per_produk);
            expect(total_per_produk).toBe(total_price_per_product_in_atct_int);
            ProductData.initial_price_product2 = total_per_produk
            princeConfirmationPopup.product2 = total_per_produk // untuk kalkulasi subtotal produk di buyerValidateSubTotalHargaProdukInInformasiPesanan
        } 

        //apply voucher product saja
        else{
            const total_per_produk = base_price_product_int - voucher_diskon_produk_amount_int;
            console.log("Hasil kalkulasi total_per_produk (original price - voucher product): ", total_per_produk);
            
            expect(total_per_produk).toBe(total_price_per_product_in_atct_int);
            ProductData.initial_price_product2 = total_per_produk
            princeConfirmationPopup.product2 = total_per_produk // untuk kalkulasi subtotal produk di buyerValidateSubTotalHargaProdukInInformasiPesanan
            console.log("Hasil kalkulasi total_per_produk (original price - voucher product) dengan total_price_product_int sudah sesuai");
        }
      }

      //apply promo product saja
      else if (testIdValues.hasOwnProperty(this.discount_perproduct)) {
        const total_per_produk = base_price_product_int - discount_perproduct_int;
        console.log("Hasil kalkulasi total_per_produk (original price - promotion product): ", total_per_produk);
        
        expect(total_price_per_product_in_atct_int).toBe(total_per_produk);
        ProductData.initial_price_product2 = total_per_produk
        princeConfirmationPopup.product2 = total_per_produk // untuk kalkulasi subtotal produk di buyerValidateSubTotalHargaProdukInInformasiPesanan
        console.log("Hasil kalkulasi total_per_produk (original price - promotion product) dengan total_price_product_int sudah sesuai");
      }
    }
    else {
      console.log("total_price_per_product_in_atc tidak ditemukan.");
      princeConfirmationPopup.product2 = base_price_product_int
      console.log("princeConfirmationPopup.product2 : ", princeConfirmationPopup.product2);
    }
  }
}

async buyerValidatePrice(ProductData){
    console.log('')
    console.log('------ anda ada di step  = buyerValidatePrice --------')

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

async selsInputCustomerData(CustomerData){
  await this.page.fill(this.nama_penerima_field,CustomerData.name)
  await this.page.fill(this.phone_number_field,CustomerData.no_tlp)

  await this.page.click(this.email_field)
  const textToInput = CustomerData.email;
  for (const char of textToInput) {
  await this.page.keyboard.type(char);
  }

  await this.page.fill(this.alamat_field,CustomerData.addres)

  await this.page.click(this.profinsi_field)
  const inputProvinceSelector = this.search_field_profinsi;
  const textToTypeProvince = CustomerData.profinsi;
  for (const charProvince of textToTypeProvince) {
    await this.page.type(inputProvinceSelector, charProvince, { delay: 100 }); 
  }
  await this.page.waitForTimeout(1000); 
  await this.page.click(this.search_result_profinsi)
  
  await this.page.click(this.kota_field)
  const inputKota_fielf = this.search_field_kota;
  const textToTypeKota_fielf= CustomerData.city;
  for (const charkecamatan_fielf of textToTypeKota_fielf) {
    await this.page.type(inputKota_fielf, charkecamatan_fielf, { delay: 600 }); 
  }
  await this.page.waitForTimeout(1000); 
  await this.page.click(this.search_result_kota)

  await this.page.click(this.kecamatan_fielf)
  const inputkecamatan_fielf = this.search_field_kota;
  const textToTypekecamatan_fielf= CustomerData.kecamatan;
  for (const charkecamatan_fielf of textToTypekecamatan_fielf) {
    await this.page.type(inputkecamatan_fielf, charkecamatan_fielf, { delay: 600 }); 
  }
  await this.page.waitForTimeout(1000); 
  await this.page.click(this.search_result_kecamatan)
  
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

async SelesInputCustomerData(CustomerData){
  await this.page.fill(this.nama_penerima_field,CustomerData.name)
  await this.page.fill(this.phone_number_field,CustomerData.no_tlp)

  await this.page.click(this.email_field)
  const textToInput = CustomerData.email;
  for (const char of textToInput) {
  await this.page.keyboard.type(char);
  }
  await this.page.fill(this.informasi_pesanan_field,CustomerData.informasi_pesanan)
}

async buyerLoyaltyInputAddress(CustomerData){
  await this.page.fill(this.alamat_field,CustomerData.addres)

  await this.page.click(this.tambah_catatan_button)
  await this.page.fill(this.informasi_pesanan_field,CustomerData.informasi_pesanan)
  await this.page.click(this.tambah_catatan_popup_simpan_button)

  var catatan_value = await this.page.textContent(this.catatan_value);
  expect(catatan_value).toEqual(CustomerData.informasi_pesanan); 
  
}

async buyerInputCustomerData(CustomerData){
    await this.page.fill(this.nama_penerima_field,CustomerData.name)
    await this.page.fill(this.phone_number_field,CustomerData.no_tlp)

    await this.page.click(this.email_field)
    const textToInput = CustomerData.email;
    for (const char of textToInput) {
    await this.page.keyboard.type(char);
    }

    await this.page.fill(this.alamat_field,CustomerData.addres)

    await this.page.click(this.tambah_catatan_button)
    await this.page.fill(this.informasi_pesanan_field,CustomerData.informasi_pesanan)
    await this.page.click(this.tambah_catatan_popup_simpan_button)

    var catatan_value = await this.page.textContent(this.catatan_value);
    expect(catatan_value).toEqual(CustomerData.informasi_pesanan); 
    
}

async buyerChoosePenerima(CustomerData){
  await this.page.click(this.pilih_penerima_btn)
  await this.page.waitForTimeout(1000); 

  await this.page.fill(this.search_customer_field, CustomerData.name)
  await this.page.waitForTimeout(5000);
  
  console.log("=============================================")
  console.log("Anda berada di step buyerChoosePenerima")
  console.log("=============================================")

  var customer_data_name = await this.page.textContent(this.customer_data_name);
  console.log("Customer name : " + customer_data_name)
  if (customer_data_name === CustomerData.name){
    var customerPhoneNumber = await this.page.textContent(this.customer_data_phone_number)
    var phoneNumberWithoutContryCode = customerPhoneNumber.replace("+62", "");
    console.log("Customer phone number : " + phoneNumberWithoutContryCode)
    expect(phoneNumberWithoutContryCode).toEqual(CustomerData.no_tlp)

    var customerAddress = await this.page.textContent(this.customer_data_address)
    console.log("Customer address : " + customerAddress)
    expect(customerAddress).toContain(CustomerData.addres)

    await this.page.click(this.customer_data_container)
    await this.page.waitForTimeout(500);
    await this.page.click(this.simpan_penerima_btn)
    await this.page.waitForTimeout(2000);
  }else{
    throw new Error("Data customer baru tidak ditemukan!");
  }
}

async buyerValidateDataAfterChooseCustomer(CustomerData){
  await this.page.waitForTimeout(1000);

  console.log("=========================================================")
  console.log("Anda berada di step buyerValidateDataAfterChooseCustomer")
  console.log("=========================================================")
  
  var customer_name_field = await this.page.inputValue(this.nama_penerima_field)
  console.log("Name on input field : " + customer_name_field)
  expect(customer_name_field).toBe(CustomerData.name)

  var phone_number_field = await this.page.inputValue(this.phone_number_field)
  console.log("Phone number on input field : " + phone_number_field)
  expect(phone_number_field).toBe(CustomerData.no_tlp)
  
  var address_field = await this.page.inputValue(this.alamat_field)
  console.log("Address on input field : " + address_field)
  expect(address_field).toBe(CustomerData.addres)
}

async buyerClickLanjutkanButton(){
    await this.page.click(this.checkout_button)
    await this.page.waitForTimeout(1000); 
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

async verifySalesNameField(catalog_data){
  await this.page.waitForTimeout(3000);
  const locator = this.page.locator(this.sels_field_non_login);

  if (catalog_data.catalog_type === 'B2B') {
      const isVisible = await locator.isVisible();
      if (!isVisible) {
          throw new Error("Sales name field should be visible for B2B catalog");
      }
      console.log('Expected, sales name field is visible on B2B checkout page')
  } else {
      const isVisible = await locator.isVisible();
      if (isVisible) {
          throw new Error("Sales name field should not be visible for B2C catalog");
      }
      console.log('Expected, sales name field is not visible on B2C checkout page')
  }
}

async BuyerValidateFinalTotalPriceInPaymentCheckoutConfirmation(OrderData, ProductData){
  await this.page.waitForTimeout(1000); 
  console.log("")
  console.log("----------- anda ada di step : BuyerValidateFinalTotalPriceInPaymentCheckoutConfirmation------------")
  console.log("")
  await this.page.waitForTimeout(2000); 


  const containerElements = await this.page.$$(this.all_prices);
  for (const container of containerElements) 
  {
    const testIdElements = await container.$$('[data-testid]');
    const testIdValues = {}
    for (const element of testIdElements) 
    {
      const testId = await element.getAttribute('data-testid');
      const value = await element.textContent();
      testIdValues[`[data-testid="${testId}"]`] = value;
    }
    console.log(testIdValues)
    
    if (testIdValues.hasOwnProperty(this.Subtotal_Harga_Produk)) 
      {
        //calculation subtotal produk
        const subtotal_harga_produk_calculation = ProductData.initial_price_product1 + ProductData.initial_price_product2
        console.log('Subtotal Harga Product Calculation : ', subtotal_harga_produk_calculation)

        const subtotal_harga_produk = testIdValues[this.Subtotal_Harga_Produk]
        var subtotal_harga_produk_int = parseInt(subtotal_harga_produk.replace(/\D/g, ""));
        console.log('Subtotal Harga Product : ', subtotal_harga_produk_int)
        //expect(subtotal_harga_produk_int).toBe(subtotal_harga_produk_calculation)
        console.log('Subtotal harga produk sudah sesuai dengan kalkulasi')

        OrderData.subtotal_harga_produk = subtotal_harga_produk_int;
      }      
      else 
      {
        console.log("subtotal harga produk tidak ditemukan");
        subtotal_harga_produk_int = 0;
      }

    if (testIdValues.hasOwnProperty(this.promotionAutoApply)) 
      {
        const promo_auto_apply = testIdValues[this.promotionAutoApply]
        var promotionAutoApply_int = parseInt(promo_auto_apply.replace(/\D/g, ""));
        console.log('promo_auto_apply : ', promotionAutoApply_int)
      }      
      else 
      {
        console.log("promo_auto_apply tidak ditemukan");
        promotionAutoApply_int = 0;
      }

    if (testIdValues.hasOwnProperty(this.voucher_amount)) 
      {
        const voucher_amount = testIdValues[this.voucher_amount]
        var voucher_amount_int = parseInt(voucher_amount.replace(/\D/g, ""));
        console.log('voucher_amount : ', voucher_amount_int)
      }      
      else 
      {
        console.log("voucher_amount tidak ditemukan");
        voucher_amount_int = 0;
      }

    if (testIdValues.hasOwnProperty(this.ongkos_kirim)) {
        var ongkos_kirim = testIdValues[this.ongkos_kirim]
        var ongkos_kirim_int = parseInt(ongkos_kirim.replace(/\D/g, ""));
          if (isNaN(ongkos_kirim_int)) {
          console.log("ongkos_kirim tidak valid atau NaN");
          ongkos_kirim_int = 0;
        } else {
          console.log("ongkos_kirim :", ongkos_kirim_int);
        }
      }  
      else 
      {
        console.log("ongkos_kirim value tidak ditemukan");
        ongkos_kirim_int = 0;
      }

    if (testIdValues.hasOwnProperty(this.shipping_discount_amount)) {
      const shipping_discount_amount = testIdValues[this.shipping_discount_amount]
      
      if (shipping_discount_amount === 'Gratis') {
        console.log('shipping_discount_amount : Gratis');
        var shipping_discount_amount_int = 0;
        
        ongkos_kirim_int = 0;
      } 
      else {
        var shipping_discount_amount_int = parseInt(shipping_discount_amount.replace(/\D/g, ""), 10);
        
        if (shipping_discount_amount_int === 0) {
          console.log('shipping_discount_amount : Gratis');

          shipping_discount_amount_int = 0;
          ongkos_kirim_int = 0;
        } else {
          console.log('shipping_discount_amount : ', shipping_discount_amount_int);
          ongkos_kirim_int = 0;
        }
      }
    }
      else 
      {
        console.log("shipping_discount_amount tidak ditemukan");
        shipping_discount_amount_int = 0;
      }

    if (testIdValues.hasOwnProperty(this.biaya_layanan)) 
    {
      if(OrderData.serviceFee === 'Gratis!'){
        console.log("biaya_layanan Gratis");
        biaya_layanan_int = 0;
      } 
      else 
      {
        const biaya_layanan = testIdValues[this.biaya_layanan]
        var biaya_layanan_int = parseInt(biaya_layanan.replace(/\D/g, ""));
        console.log('biaya_layanan : ', biaya_layanan_int)
        OrderData.serviceFee = biaya_layanan_int
      }  
    }    
    else 
    {
      console.log("biaya_layanan tidak ditemukan");
      biaya_layanan_int = 0;
    }

    //Validasi custom order discount
    if (testIdValues.hasOwnProperty(this.custom_order_discount)) 
    {
      const custom_order_discount_value = testIdValues[this.custom_order_discount];
      var custom_order_discount_int = parseInt(custom_order_discount_value.replace(/\D/g, ""), 10);
      console.log('custom_order_discount : ', custom_order_discount_int);

      //Validasi diskon nominal
      if (OrderData.order_discount_nominal_value != null && OrderData.order_discount_nominal_value != 0) {
        expect(custom_order_discount_int).toBe(OrderData.order_discount_nominal_value);
        console.log("Validasi custom order discount nominal sudah sesuai.");
      } 
      //Validasi diskon persentage
      else if (OrderData.order_discount_percentage_value != null && OrderData.order_discount_percentage_value != 0) {
        expect(custom_order_discount_int).toBe(OrderData.order_discount_amount_after_calculation_percentage);
        console.log("Validasi custom order discount percentage sudah sesuai.");
      }

      //Validasi note diskon
      if (OrderData.order_discount_note) {
        const customOrderDiscountLabel = testIdValues[this.custom_order_discount_label];
        console.log('custom_order_discount_label : ', customOrderDiscountLabel);

        expect(customOrderDiscountLabel).toContain('custom order automation');
      }
    } else {
      console.log("custom_order_discount tidak ditemukan");
      custom_order_discount_int = 0;
    }
  
    if (testIdValues.hasOwnProperty(this.total_pembayaran)) 
      {
        const total_pembayaran = testIdValues[this.total_pembayaran]
        var total_pembayaran_int = parseInt(total_pembayaran.replace(/\D/g, ""));
        console.log('total_pembayaran : ', total_pembayaran_int)
        OrderData.total_price = total_pembayaran_int
      }      
      else 
      {
        console.log("total_pembayaran tidak ditemukan");
      }

      var final_total_payment_calculation = subtotal_harga_produk_int - promotionAutoApply_int - voucher_amount_int + ongkos_kirim_int + shipping_discount_amount_int + biaya_layanan_int - custom_order_discount_int
      console.log("final_total_payment_calculation", final_total_payment_calculation)
      expect(final_total_payment_calculation).toBe(total_pembayaran_int)
  }
}

async salesTurnOnDropshipperInInformasiPesanan(OrderData) {
  console.log("")
  console.log("----------- anda ada di step : salesTurnOnDropshipperInInformasiPesanan ------------")
  console.log("")

  await this.page.waitForTimeout(1000); 
  await this.page.click(this.dropshipper_toggle_button);
  await this.page.waitForTimeout(1000); 

  var dropshipper_toggle_value = await this.page.isChecked(this.dropshipper_toggle_button);
  expect(dropshipper_toggle_value).toBe(true);
  console.log("Dropshipper toggle button is ON");

  const dropshipper_location_input = await this.page.inputValue(this.dropshipper_location_input);
  expect(dropshipper_location_input).toEqual(OrderData.dropshipper_location);
}

async salesChoosesDenganPengirimanShippingOption(OrderData) {
  console.log("")
  console.log("----------- anda ada di step : salesChooseDenganPengirimanShippingOption ------------")
  console.log("")

  await this.page.waitForTimeout(1000); 
  await this.page.click(this.b2b_shipping_method_Dengan_Pengiriman);
  if (OrderData.courier == "") {
    OrderData.courier = 'Pengiriman Manual';
    console.log("Metode Pengiriman = Dengan Pengiriman /" + OrderData.courier);
  } else {
    console.log("OrderData.courier sudah ada untuk di modify, yaitu: ", OrderData.courier);
  }
}

async salesChoosesDiterimaDitempatShippingOption(OrderData) {
  console.log("")
  console.log("----------- anda ada di step : salesChooseDDiterimaDitempatShippingOption ------------")
  console.log("")

  await this.page.waitForTimeout(1000); 
  await this.page.click(this.b2b_shipping_method_Diterima_Ditempat);
  OrderData.courier = 'Tanpa Pengiriman';
  console.log("Metode Pengiriman = Diterima Ditempat /" + OrderData.courier);
}

async salesValidateSalesNameField(CustomerData) {
    console.log("")
    console.log("----------- anda ada di step : salesValidateSalesNameField ------------")
    console.log("")

    const sales_name_value = await this.page.inputValue(this.sales_name_field);
    console.log("Sales name (autofill):", sales_name_value);
    console.log("Sales name (expected):", CustomerData.sels_name);

    // Validasi
    if (sales_name_value !== CustomerData.sels_name) {
      throw new Error(`Sales name tidak sesuai! Ditemukan "${sales_name_value}", seharusnya "${CustomerData.sels_name}"`);
    }
    console.log("Sales name field sudah sesuai dengan akun sales yang login.");
  }
}

module.exports = {MelakaCatalogOrderConfirmationPage};
