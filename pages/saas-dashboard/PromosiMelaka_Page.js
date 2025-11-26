const { expect } = require("@playwright/test");

class PromosiMelaka_Page{
    constructor(page){
        this.page = page;
        this.env = process.env.ENV;

        this.tambah_promosi_baru = '[data-testid="store-promo-page__button__create-promo"]';

        this.promotion_name_list = '[data-testid="melaka-vocher__confirmation-modal__promotion-name__text__value"]';
        this.lokasi_promosi_list = '[data-testid="melaka-promo-table__text__promo-location-channel-kasir"]';
        this.lokasi_catalog_promosi_list = '[data-testid="melaka-promo-table__text__promo-location-channel-catalog"]';
        this.lokasi_cashier_promosi_list = '[data-testid="melaka-promo-table__text__promo-location-channel-kasir"]'
        this.aturan_promosi_label_information_list = '[data-testid="melaka-promo-table__text__promo-rule-type"]';
        this.aturan_promosi_information_list = '[data-testid="melaka-promo-table__text__promo-location-channel-kasir"]';
        this.lihat_detail_aturan_promosi = '[data-testid="melaka-promo-table__button__promo-see-detail"]';
        this.jumlah_order_list_promosi = '[data-testid="melaka-promo-table__button__promo-see-detail"]';
        this.togle_promotion_list = '[data-testid="melaka-promo-table__text_promo-active-status-toggle"]';
        this.conforim_togle_action = '[data-testid="melaka-promo-table-active-modal__button__toggle-promo-active"]';
        this.status_promotion_list = '[data-testid="melaka-promo-table__text_promo-active-status-label"]';
    
        this.promotion_name_detail_popup_promotion_list = '[data-testid="melaka-promo__field__promotion-name"]';
        this.detail_popup_aturan_promosi_list = '[//*[@id="headlessui-dialog-:r1gc:"]/div/div[2]/div[2]/div/div/div/ol/li[1]/span[1]]';
        this.close_popup_detail_promotion_popup = '[data-testid="melaka-promo__info-modal__button__close"]';
        this.back_button_from_detail_promotion = '[data-testid="melaka-promo-detail__button__cancel"]'
        
        this.promotion_detail_start_date = '[data-testid="melaka-promo__field__duration__input-start-date__text-field"]'
        this.promotion_detail_end_date = '[data-testid="melaka-promo__field__duration__input-end-date__text-field"]'
        this.promotion_detail_duration_days = '[data-testid="melaka-promo__field__duration__input-days__all__checkbox"]'
        this.promotion_detail_start_time = '[data-testid="melaka-promo__field__duration__input-start-time__text-field"]'
        this.promotion_detail_end_time = '[data-testid="melaka-promo__field__duration__input-end-time__text-field"]'
        this.promotion_detail_promo_rules = 'xpath=//button[@data-testid="melaka-promo__field__promotion-rule"]/div/div/input'
        this.promotion_detail_min_order_shipping = '[data-testid="shipment-discount__input__minimum-order"]'
        this.promotion_detail_max_disc_shipping = '[data-testid="shipment-discount__input__max-discount"]'
        this.promotion_detail_aktivasi_promo_otomatis = 'xpath=//input[@data-testid="melaka-promo__radio__promotion-activation-automatic"]/following-sibling::label/span'
        this.promotion_detail_min_order_schema = '[data-testid="melaka-promo__input__min-order-amount"]'
        this.popup_confirmation_ya_btn = '[data-testid="melaka-promo-table-active-modal__button__toggle-promo-active"]'
        this.simpan_button_inpoup = 'button:has(span:text("Simpan"))';
        this.promo_all_product_percentage_in_detail = '[data-testid="discount-all-products-inputs__input__percentage-discount"]'
        this.promo_all_product_fix_amount_in_detail = '[data-testid="discount-all-products-inputs__input__nominal-discount"]'
        this.promotion_detail_promo_rules_product = 'input[data-testid="melaka-promo__option--minimum_order_quantity"]'
        
        this.promotion_container_list = 'xpath=//*[@id="__next"]/div/div[3]/main/div/div[4]/div/div[2]/div[2]/div/table/tbody/tr';
    }

    async ClickSimpanButtonInPopupConfirmationCreatePromotion(){
        console.log("---ClickSimpanButtonInPopupConfirmationCreatePromotion---")

        await this.page.click(this.simpan_button_inpoup+'>> nth=1', { timeout: 10000 });
        await this.page.waitForTimeout(1500);

    }

    async validatePromotionStatusShouldInactive(promotion_data) {
        console.log("---ValidatePromotionStatusShouldInactive---")
        await this.page.waitForTimeout(2000);

        const promotionContainer = this.page.locator(this.promotion_container_list);
        try {
            const count = await promotionContainer.count();
            console.log("Jumlah promo:", count);

            for (let i = 0; i < count; i++) {
                const promo = promotionContainer.nth(i);

                const catalogChannel = await promo.locator(this.lokasi_catalog_promosi_list).innerText();
                
                // Cek apakah catalog channel ini yang dicari
                if (catalogChannel == promotion_data.channel) {

                    console.log(`Promo ditemukan di ${i+1} dengan channel: ${catalogChannel}`);

                    // Ambil status promosi (active/inactive)
                    const status = await promo.locator(this.status_promotion_list).innerText();

                    if (status == "Non Aktif") {
                        console.log(`Status promo sudah INACTIVE, tidak perlu diubah.`);
                    } else if (status == "Aktif") {
                        console.log(`Status promo masih ACTIVE, menonaktifkan...`);
                        await promo.locator(this.togle_promotion_list).click();
                        await this.page.click(this.conforim_togle_action, { timeout: 10000 }); 

                        expect(promo.locator(this.status_promotion_list)).toHaveText('Non Aktif', { timeout: 5000 });
                        console.log("Promotion status berhasil di non-aktifkan");
                        break;
                    }
                }
            }
        } catch (error) {
            console.error("Error validating promotion status:", error);
        }
    }

    async ClickTambahPromosiBaruButton(){
        console.log("---ClickTambahPromosiBaruButton---")

        await this.page.waitForTimeout(500);
        await this.page.click(this.tambah_promosi_baru, { timeout: 10000 });
        await this.page.waitForTimeout(3000);
    }

    async validateNamePromotionInList(promotion_create_data){
        console.log("---Validate in Promotion List---")
        await expect(this.page.locator(this.promotion_name_list+'>> nth=0')).toHaveText(promotion_create_data.name, { timeout: 5000 });
        console.log("Promotion name= " + promotion_create_data.name)
    }
    async validateLocationPromotionInList(promotion_data){
        await this.page.waitForTimeout(1000);
        var channel = promotion_data.channel.toString();
        var channel_popup = await this.page.textContent(this.lokasi_promosi_list+'>> nth=0');

        expect(channel_popup.toLowerCase()).toEqual(channel.toLowerCase());

        //await expect(this.page.locator(this.lokasi_promosi_list+'>> nth=0')).toHaveText(promotion_data.channel, { timeout: 5000 });
        console.log("Promotion location= " + promotion_data.channel)
    }
    async validateLocationCatalogPromotionInList(promotion_data){
        if (promotion_data.channel === 'Melaka kasir'){
            const channelText = (await this.page.locator(this.lokasi_cashier_promosi_list + '>> nth=0').textContent()).toLowerCase();
            
            expect(channelText).toEqual(promotion_data.channel.toLowerCase(), { timeout: 5000 });
            console.log("Cashier Promo Location= " + promotion_data.channel)
        } else{
            await expect(this.page.locator(this.lokasi_catalog_promosi_list+'>> nth=0')).toHaveText(promotion_data.channel, { timeout: 5000 });
            console.log("Catalog Promo Location= " + promotion_data.channel)
        }
    }
    async validateAturanPromosiPromotionInList(promotion_create_data){
        await expect(this.page.locator(this.aturan_promosi_label_information_list+'>> nth=0')).toHaveText(promotion_create_data.promotion_rules, { timeout: 5000 });
        console.log("Shipping Promo Aturan Promosi= " + promotion_create_data.promotion_rules)
    }
    async clickLihatDetailPromotionInList(){
        await this.page.waitForTimeout(2000);
        await this.page.click(this.lihat_detail_aturan_promosi, { timeout: 10000 });
    }
    async validatePromosiOngkirInDetailPromotion(promotion_create_data){
        console.log("---Validation in Detail Promotion---")
        await this.page.waitForTimeout(5000);
        var detail_promotion_promo_name = await this.page.inputValue(this.promotion_name_detail_popup_promotion_list);
        expect(promotion_create_data.name).toEqual(detail_promotion_promo_name);
        console.log("Promotion name= " + detail_promotion_promo_name)

        var promotion_detail_start_date = await this.page.inputValue(this.promotion_detail_start_date);
        expect(promotion_create_data.start_date).toEqual(promotion_detail_start_date);
        console.log("Promotion start date= " + promotion_detail_start_date)

        var promotion_detail_end_date = await this.page.inputValue(this.promotion_detail_end_date);
        expect(promotion_create_data.end_date).toEqual(promotion_detail_end_date);
        console.log("Promotion end date= " + promotion_detail_end_date)
        
        var promotion_detail_start_time = await this.page.inputValue(this.promotion_detail_start_time);
        expect(promotion_create_data.start_time).toEqual(promotion_detail_start_time)
        console.log("Promotion start time= " + promotion_detail_start_time)

        var promotion_detail_end_time = await this.page.inputValue(this.promotion_detail_end_time);
        expect(promotion_create_data.end_time).toEqual(promotion_detail_end_time)
        console.log("Promotion end time= " + promotion_detail_end_time)

        var promotion_detail_promo_rules = await this.page.inputValue(this.promotion_detail_promo_rules);
        expect(promotion_create_data.promotion_rules).toEqual(promotion_detail_promo_rules)
        console.log("Promotion rules= " + promotion_detail_promo_rules)

        var promotion_detail_min_order_shipping = await this.page.inputValue(this.promotion_detail_min_order_shipping);
        var promotion_detail_min_order_shipping_number = promotion_detail_min_order_shipping.replace(/[^\d]/g, '');
        expect(promotion_create_data.min_nominal_order).toEqual(promotion_detail_min_order_shipping_number)
        console.log("Promotion min nominal order= " + promotion_detail_min_order_shipping_number)
        
        var promotion_detail_max_disc_shipping = await this.page.inputValue(this.promotion_detail_max_disc_shipping);
        var promotion_detail_max_disc_shipping_number = promotion_detail_max_disc_shipping.replace(/[^\d]/g, '');
        expect(promotion_create_data.max_discount).toEqual(promotion_detail_max_disc_shipping_number)
        console.log("Promotion max discount= " + promotion_detail_max_disc_shipping_number)

        var promotion_detail_aktivasi_promo_otomatis = await this.page.textContent(this.promotion_detail_aktivasi_promo_otomatis);
        expect(promotion_create_data.aktivasi_promosi).toEqual(promotion_detail_aktivasi_promo_otomatis)
        console.log("Promotion activation= " + promotion_detail_aktivasi_promo_otomatis)
    }

    async validatePromosiNominalPembelianMinimum(promotion_create_data){
        console.log("---Validation in Detail Promotion---")
        await this.page.waitForTimeout(5000);
        var detail_promotion_promo_name = await this.page.inputValue(this.promotion_name_detail_popup_promotion_list);
        expect(promotion_create_data.name).toEqual(detail_promotion_promo_name);
        console.log("Promotion name= " + detail_promotion_promo_name)

        var promotion_detail_start_date = await this.page.inputValue(this.promotion_detail_start_date);
        expect(promotion_create_data.start_date).toEqual(promotion_detail_start_date);
        console.log("Promotion start date= " + promotion_detail_start_date)

        var promotion_detail_end_date = await this.page.inputValue(this.promotion_detail_end_date);
        expect(promotion_create_data.end_date).toEqual(promotion_detail_end_date);
        console.log("Promotion end date= " + promotion_detail_end_date)
        
        var promotion_detail_start_time = await this.page.inputValue(this.promotion_detail_start_time);
        expect(promotion_create_data.start_time).toEqual(promotion_detail_start_time)
        console.log("Promotion start time= " + promotion_detail_start_time)

        var promotion_detail_end_time = await this.page.inputValue(this.promotion_detail_end_time);
        expect(promotion_create_data.end_time).toEqual(promotion_detail_end_time)
        console.log("Promotion end time= " + promotion_detail_end_time)

        var promotion_detail_promo_rules = await this.page.inputValue(this.promotion_detail_promo_rules);
        expect(promotion_create_data.promotion_rules).toEqual(promotion_detail_promo_rules)
        console.log("Promotion rules= " + promotion_detail_promo_rules)

        var promotion_detail_min_order_schema= await this.page.inputValue(this.promotion_detail_min_order_schema);
        var promotion_detail_min_order_schema_number = promotion_detail_min_order_schema.replace(/[^\d]/g, '');
        expect(promotion_create_data.min_nominal_order_schema).toEqual(promotion_detail_min_order_schema_number)
        console.log("Promotion min nominal order= " + promotion_detail_min_order_schema_number)

        var promotion_detail_aktivasi_promo_otomatis = await this.page.textContent(this.promotion_detail_aktivasi_promo_otomatis);
        expect(promotion_create_data.aktivasi_promosi).toEqual(promotion_detail_aktivasi_promo_otomatis)
        console.log("Promotion activation= " + promotion_detail_aktivasi_promo_otomatis)
    }

    async validateAturanPromosiInPopupDetailPromotion(promotion_create_data){
        console.log(promotion_create_data.promotion_rules)
        var promotion_rules = promotion_create_data.promotion_rules.toString();
        var aturan_promosi_label_information_list = await this.page.textContent(this.aturan_promosi_label_information_list);

        expect (aturan_promosi_label_information_list).toEqual(promotion_rules);

    }

    async checkStatusPromotionActive(){
        await expect(this.page.locator(this.status_promotion_list+'>> nth=0')).toHaveText('Aktif', { timeout: 5000 });

    }
    async NonaktifkanPromotion(){
        await this.page.click(this.togle_promotion_list+'>> nth=0', { timeout: 10000 }); 
    }
    
    async KonfirmationNonaktifPromotionInPopupConfirmatio(){
        await this.page.waitForTimeout(1500);
        await this.page.click(this.conforim_togle_action, { timeout: 10000 }); 
    }
    async checkStatusPromotionNonaktif(){
        await this.page.waitForTimeout(1500);
        await expect(this.page.locator(this.status_promotion_list+'>> nth=0')).toHaveText('Non Aktif', { timeout: 5000 });
        console.log("Promotion status berhasil di non-aktifkan")
    }

    async validatePromotionPercentageSemuaProductInDetail(promotion_data, promotion_create_data){
        console.log("===============================================");
        console.log("Anda ada di step : validatePromotionPercentageSemuaProductInDetail");
        console.log("===============================================");

        var detail_promotion_promo_name = await this.page.inputValue(this.promotion_name_detail_popup_promotion_list);
        expect(promotion_create_data.name).toEqual(detail_promotion_promo_name);
        console.log("Promotion name= " + detail_promotion_promo_name)

        var promotion_detail_start_date = await this.page.inputValue(this.promotion_detail_start_date);
        expect(promotion_create_data.start_date).toEqual(promotion_detail_start_date);
        console.log("Promotion start date= " + promotion_detail_start_date)

        var promotion_detail_end_date = await this.page.inputValue(this.promotion_detail_end_date);
        expect(promotion_create_data.end_date).toEqual(promotion_detail_end_date);
        console.log("Promotion end date= " + promotion_detail_end_date)
        
        var promotion_detail_start_time = await this.page.inputValue(this.promotion_detail_start_time);
        expect(promotion_create_data.start_time).toEqual(promotion_detail_start_time)
        console.log("Promotion start time= " + promotion_detail_start_time)

        var promotion_detail_end_time = await this.page.inputValue(this.promotion_detail_end_time);
        expect(promotion_create_data.end_time).toEqual(promotion_detail_end_time)
        console.log("Promotion end time= " + promotion_detail_end_time)

        var promotion_detail_promo_rules = await this.page.inputValue(this.promotion_detail_promo_rules);
        expect(promotion_create_data.promotion_rules).toEqual(promotion_detail_promo_rules)
        console.log("Promotion rules= " + promotion_detail_promo_rules)

        var promotion_detail_aktivasi_promo_otomatis = await this.page.textContent(this.promotion_detail_aktivasi_promo_otomatis);
        expect(promotion_create_data.aktivasi_promosi).toEqual(promotion_detail_aktivasi_promo_otomatis)
        console.log("Promotion activation= " + promotion_detail_aktivasi_promo_otomatis)

        var promo_value_in_detail = await this.page.inputValue(this.promo_all_product_percentage_in_detail);
        var promo_value_in_detail_int = parseInt(promo_value_in_detail.replace(/\D/g, ''));
        console.log("Promo All Products Percentage Value = " + promo_value_in_detail_int)
        expect(promo_value_in_detail_int).toEqual(parseInt(promotion_data.percent))
    }

    async validatePromotionFixAmountSemuaProductInDetail(promotion_data, promotion_create_data){
        console.log("===============================================");
        console.log("Anda ada di step : validatePromotionFixAmountSemuaProductInDetail");
        console.log("===============================================");

        var detail_promotion_promo_name = await this.page.inputValue(this.promotion_name_detail_popup_promotion_list);
        expect(promotion_create_data.name).toEqual(detail_promotion_promo_name);
        console.log("Promotion name= " + detail_promotion_promo_name)

        var promotion_detail_start_date = await this.page.inputValue(this.promotion_detail_start_date);
        expect(promotion_create_data.start_date).toEqual(promotion_detail_start_date);
        console.log("Promotion start date= " + promotion_detail_start_date)

        var promotion_detail_end_date = await this.page.inputValue(this.promotion_detail_end_date);
        expect(promotion_create_data.end_date).toEqual(promotion_detail_end_date);
        console.log("Promotion end date= " + promotion_detail_end_date)
        
        var promotion_detail_start_time = await this.page.inputValue(this.promotion_detail_start_time);
        expect(promotion_create_data.start_time).toEqual(promotion_detail_start_time)
        console.log("Promotion start time= " + promotion_detail_start_time)

        var promotion_detail_end_time = await this.page.inputValue(this.promotion_detail_end_time);
        expect(promotion_create_data.end_time).toEqual(promotion_detail_end_time)
        console.log("Promotion end time= " + promotion_detail_end_time)

        var promotion_detail_promo_rules = await this.page.inputValue(this.promotion_detail_promo_rules);
        expect(promotion_create_data.promotion_rules).toEqual(promotion_detail_promo_rules)
        console.log("Promotion rules= " + promotion_detail_promo_rules)

        var promotion_detail_aktivasi_promo_otomatis = await this.page.textContent(this.promotion_detail_aktivasi_promo_otomatis);
        expect(promotion_create_data.aktivasi_promosi).toEqual(promotion_detail_aktivasi_promo_otomatis)
        console.log("Promotion activation= " + promotion_detail_aktivasi_promo_otomatis)

        var promo_value_in_detail = await this.page.inputValue(this.promo_all_product_fix_amount_in_detail);
        var promo_value_in_detail_int = parseInt(promo_value_in_detail.replace(/\D/g, ''));
        console.log("Promo All Products Fix Amount Value = " + promo_value_in_detail_int)

        expect(promo_value_in_detail_int).toEqual(parseInt(promotion_data.nominal))
    }

}
module.exports = {PromosiMelaka_Page};