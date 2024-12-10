const { expect } = require("@playwright/test");

class PromosiMelaka_Page{
    constructor(page){
        this.page = page;
        this.env = process.env.ENV;

        this.tambah_promosi_baru = '[data-testid="store-promo-page__button__create-promo"]';

        this.promotion_name_list = '[data-testid="melaka-promo-table__text__title"]';
        this.lokasi_promosi_list = '[data-testid="melaka-promo-table__text__promo-location-channel-kasir"]';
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
    
    }

    async ClickTambahPromosiBaruButton(){
        await this.page.waitForTimeout(500);
        await this.page.click(this.tambah_promosi_baru, { timeout: 10000 });
        await this.page.waitForTimeout(500);
    }

    async validateNamePromotionInList(promotion_create_data){
        console.log(promotion_create_data.name)
        await expect(this.page.locator(this.promotion_name_list+'>> nth=0')).toHaveText(promotion_create_data.name, { timeout: 5000 });
    }
    async validateLocationPromotionInList(promotion_data){
        await expect(this.page.locator(this.lokasi_promosi_list+'>> nth=0')).toHaveText(promotion_data.channel, { timeout: 5000 });
    }
    async validateAturanPromosiInPopupDetailPromotion(promotion_create_data){
        console.log(promotion_create_data.promotion_rules)
        await expect(this.page.locator(this.aturan_promosi_label_information_list+'>> nth=0')).toHaveText(promotion_create_data.promotion_rules, { timeout: 5000 });

        await this.page.click(this.lihat_detail_aturan_promosi+'>> nth=0', { timeout: 10000 });
        await this.page.waitForTimeout(500);
        var PromotionName = await this.page.inputValue(this.promotion_name_detail_popup_promotion_list);
        console.log('------->>>' + PromotionName);

        expect(PromotionName).toEqual(promotion_create_data.name, { timeout: 5000 });

        // add moe data validation, karena skarang promotion ini detailnya udah seperti voucher

        await this.page.click(this.back_button_from_detail_promotion, { timeout: 10000 });

    }

    async checkStatusPromotionActive(){
        await expect(this.page.locator(this.status_promotion_list+'>> nth=0')).toHaveText('Aktif', { timeout: 5000 });

    }
    async NonaktifkanPromotion(){
        await this.page.click(this.togle_promotion_list+'>> nth=0', { timeout: 10000 });        
    }
    
    async KonfirmationNonaktifPromotionInPopupConfirmatio(){
        await this.page.click(this.conforim_togle_action, { timeout: 10000 }); 
    }
    async checkStatusPromotionNonaktif(){
        await expect(this.page.locator(this.status_promotion_list+'>> nth=0')).toHaveText('Non Aktif', { timeout: 5000 });
    }


}
module.exports = {PromosiMelaka_Page};