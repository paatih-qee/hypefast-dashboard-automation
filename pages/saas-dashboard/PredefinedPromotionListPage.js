const { expect } = require("@playwright/test");
const dateFormater = require('../../helper/dateFormater');

class PredefinedPromotionListPage{

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    // Predefined Promotion list
    this.predefined_promotion_list_title_page = '[data-testid="melaka-promo__text__page-title"]';
    this.predefined_promotion_list_create_promo_button = '[data-testid="store-promo-page__button__create-promo"]';
    this.predefined_promotion_list_center_create_promo_button = '[data-testid="melaka-promo-table__button__create-promo"]:visible';
    this.predefined_promotion_list_promotion_name = '[data-testid="melaka-promo-table__text__title"]';
    this.predefined_promotion_list_promotion_created_date_label = '[data-testid="melaka-promo-table__text__created-date-label"]';
    this.predefined_promotion_list_promotion_created_date_value = '[data-testid="melaka-promo-table__text__created-date"]';
    this.predefined_promotion_list_promotion_location_melaka_cashier = '[data-testid="melaka-promo-table__text__promo-location-channel-kasir"]';
    this.predefined_promotion_list_promotion_location_melaka_catalog = '[data-testid="melaka-promo-table__text__promo-location-channel-catalog"]';
    this.predefined_promotion_list_promotion_rule = '[data-testid="melaka-promo-table__text__promo-rule-type"]';
    this.predefined_promotion_list_promotion_promo_requirement = '[data-testid="melaka-promo-table__text__promo-requirement"]';
    this.predefined_promotion_list_promotion_discount_tier_type = '[data-testid="melaka-promo-table__text__tier-type"]';
    this.predefined_promotion_list_promotion_discount_promo_reward = '[data-testid="melaka-promo-table__text__promo-reward"]';
    this.predefined_promotion_list_promotion_see_detail_button = '[data-testid="melaka-promo-table__button__promo-see-detail"]';
    this.predefined_promotion_list_promotion_total_order_count = '[data-testid="melaka-promo-table__text__orders-count"]';
    this.predefined_promotion_list_promotion_total_order_count = '[data-testid="melaka-promo-table__text__orders-count"]';
    this.predefined_promotion_list_promotion_promotion_status_label = '[data-testid="melaka-promo-table__text_promo-active-status-label"]';
    this.predefined_promotion_list_promotion_promotion_status_toggle = '[data-testid="melaka-promo-table"]';
    this.predefined_promotion_list_promotion_change_confirmation_popup_title = '[data-testid="melaka-promo-table-active-modal__text__title"]';
    this.predefined_promotion_list_promotion_change_confirmation_popup_description = '[data-testid="melaka-promo-table-active-modal__text__confirmation"]';
    this.predefined_promotion_list_promotion_change_confirmation_popup_promotion_name = '[data-testid="melaka-promo-table-active-modal__text__promo-title"]';
    this.predefined_promotion_list_promotion_change_confirmation_popup_active_button = '[data-testid="melaka-promo-table-active-modal__button__toggle-promo-active"]';
    this.predefined_promotion_list_promotion_change_confirmation_cancel_button = '[data-testid="melaka-promo-table-active-modal__button__close"]';
    this.predefined_promotion_list_promotion_change_success_snackbar = '[data-testid="melaka-promo__snackbar__toggle-promo-success__message"]';
}

async clickAddNewPromotion() {
    // Click add new promotion button
    try{
        await this.page.waitForSelector(this.predefined_promotion_list_create_promo_button,{timeout:20000});
        const createButtonOnToprightPageVisible = await this.page.locator(this.predefined_promotion_list_create_promo_button).isVisible();
        if (createButtonOnToprightPageVisible) {
            // Click create button on top right page
            await this.page.click(this.predefined_promotion_list_create_promo_button, {timeout:20000});
        }
    } catch (error) {
        // Click create button on center page button
        await this.page.click(this.predefined_promotion_list_center_create_promo_button, {timeout:20000});
    }    
}

async validateNewPromotionOnPromotionList(promotion_data, discount_method, ...promo_location) {
    // Validate promotion name on promotion list
    await this.validatePromotionNameOnPromotionList(promotion_data);
    // Validate promotion created date on promotion list
    await this.validateCreatedDateOnPromotionList(promotion_data);
    // Validate promotion location on promotion list
    await this.validatePromotionLocationOnPromotionList(promotion_data, ...promo_location);
    // Validate promotion order count on promotion list
    await this.validateOrderCountOnPromotionList(promotion_data, ...promo_location);
    // Validate promotion rule and discount type on promotion list
    await this.validatePromotionRuleOnPromotionList(promotion_data, discount_method);
}

async getPromotionNameOnPromotionList(promotion_data){
    let promotion_name_on_promotion_list = [];
    
    try {
        // get promotion name on promotion list
        await this.page.waitForSelector(`//*[contains(text(),"${promotion_data.promotion_name}")]`, {timeout:50000});
        await expect(this.page.locator(this.predefined_promotion_list_promotion_name+`>> nth=${0}`)).toHaveText(promotion_data.promotion_name);
    } catch (error) {
        console.log('Need to wait until spesific search result is showing')
        await this.page.waitForTimeout(4000);
        await expect(this.page.locator(this.predefined_promotion_list_promotion_name+`>> nth=${0}`)).toHaveText(promotion_data.promotion_name);
    }

    let promotion_name_total = await this.page.locator(this.predefined_promotion_list_promotion_name).count();
    for (let i = 0; i < promotion_name_total; i++)  {
        promotion_name_on_promotion_list.push(await this.page.locator(this.predefined_promotion_list_promotion_name, {timeout:50000}).nth(i).textContent());
    }
    return promotion_name_on_promotion_list
}

async validatePromotionNameOnPromotionList(promotion_data) {
    // Validate promotion name on promotion list
    let promotion_name_on_promotion_list = await this.getPromotionNameOnPromotionList(promotion_data);
    var get_promotion_name = await promotion_data.promotion_name
    let index = promotion_name_on_promotion_list.indexOf(get_promotion_name);
    await expect(this.page.locator(this.predefined_promotion_list_promotion_name, {timeout:50000}).nth(index)).toHaveText(get_promotion_name);
}

async validateCreatedDateOnPromotionList(promotion_data) {
    // Validate promotion created date on promotion list
    let promotion_name_on_promotion_list = await this.getPromotionNameOnPromotionList(promotion_data);
    var get_promotion_name = await promotion_data.promotion_name
    let index = promotion_name_on_promotion_list.indexOf(get_promotion_name);
    await expect(this.page.locator(this.predefined_promotion_list_promotion_created_date_label, {timeout:20000}).nth(index)).toHaveText('Tanggal promosi dibuat:');
    await expect(this.page.locator(this.predefined_promotion_list_promotion_created_date_value, {timeout:20000}).nth(index)).toBeVisible();
}

async validatePromotionLocationOnPromotionList(...promo_location) {
    // Validate promotion location on promotion list
    for (let x = 0; x < promo_location.length; x++)  {
        if (promo_location[x] === 'Melaka Kasir') {
            await expect(this.page.locator(this.predefined_promotion_list_promotion_location_melaka_cashier, {timeout:20000}).nth(x)).toHaveText(promo_location[x]);
        } else if (promo_location[x] != 'Melaka Kasir') {
            await expect(this.page.locator(this.predefined_promotion_list_promotion_location_melaka_catalog, {timeout:20000}).nth(x)).toHaveText(promo_location[x]);
        }
    }
}

async validateOrderCountOnPromotionList(promotion_data) {
    // Validate promotion order count on promotion list
    let promotion_name_on_promotion_list = await this.getPromotionNameOnPromotionList(promotion_data);
    var get_promotion_name = await promotion_data.promotion_name
    let index = promotion_name_on_promotion_list.indexOf(get_promotion_name);
    await expect(this.page.locator(this.predefined_promotion_list_promotion_total_order_count, {timeout:20000}).nth(index)).toBeVisible();
}

async validatePromotionRuleOnPromotionList(promotion_data, ...discount_method) {
    // Validate promotion rule on promotion list 
    for (let x = 0; x < discount_method.length; x++)  {
        // Validate promotion rule on promotion list
        await expect(this.page.locator(this.predefined_promotion_list_promotion_rule, {timeout:20000}).nth(x)).toHaveText(promotion_data.promotion_rule);
        // Click see detail button for see promotion rule detail
        await this.page.click(this.predefined_promotion_list_promotion_see_detail_button, {timeout:20000});

        if (promotion_data.promotion_rule === 'Nominal Pembelian Minimum') {
        // Validate minimum order amount
        await expect(this.page.locator(this.predefined_promotion_list_promotion_promo_requirement, {timeout:20000}).nth(x)).toHaveText('Minimum Pembelian*: Rp '+ discount_method[x].minimum_purchase.toString().replace(/\B(?=(\d{3})+(?!\d))/g, "."));
        } else if (promotion_data.promotion_rule === 'Jumlah Pembelian Barang Minimum') {
        // Validate minimum order quantity  
        await expect(this.page.locator(this.predefined_promotion_list_promotion_promo_requirement, {timeout:20000}).nth(x)).toHaveText('Minimum Pembelian*: '+ discount_method[x].minimum_quantity+' barang');  
        }

        // Validate discount value based on discount type
        if (discount_method.type === "Fixed Amount") {
            // Validate discount type label
            await expect(this.page.locator(this.predefined_promotion_list_promotion_discount_tier_type, {timeout:20000}).nth(x)).toHaveText('Diskon Nominal');
            // Validate nominal discount amount
            await expect(this.page.locator(this.predefined_promotion_list_promotion_discount_promo_reward, {timeout:20000}).nth(x)).toHaveText('Diskon: Rp '+ discount_method[x].fixed_amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, "."));
        } else if (discount_method.type === "Percentage") {
            // Validate discount type label
            await expect(this.page.locator(this.predefined_promotion_list_promotion_discount_tier_type, {timeout:20000}).nth(x)).toHaveText('Diskon Persentase');
            if (discount_method.max_discount_amount === '') {
                // Validate percentage discount value without maximum discount amount
                await expect(this.page.locator(this.predefined_promotion_list_promotion_discount_promo_reward, {timeout:20000}).nth(x)).toHaveText('Diskon: ' +discount_method[x].percentage+ '%'.toString().replace(/\B(?=(\d{3})+(?!\d))/g, "."));
            } else {
                // Validate percentage discount value with maximum discount amount
                await expect(this.page.locator(this.predefined_promotion_list_promotion_discount_promo_reward, {timeout:20000}).nth(x)).toHaveText('Diskon: ' +discount_method[x].percentage+ '%, Maks: Rp ' + discount_method.max_discount_amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, "."));
            }
        }
    }
}

async validatePromotionProductPurchaseRuleOnPromotionList(promotion_data, product, ...discount_method) {
    for (let x = 0; x < discount_method.length; x++)  {
    // Validate promotion rule on promotion list
    await expect(this.page.locator(this.predefined_promotion_list_promotion_rule, {timeout:20000}).nth(x)).toHaveText(promotion_data.promotion_rule);
    // Click see detail button for see promotion rule detail
    await this.page.click(this.predefined_promotion_list_promotion_see_detail_button, {timeout:20000});
    // Validate purchase product rule
    await expect(this.page.locator(this.predefined_promotion_list_promotion_promo_requirement, {timeout:20000}).nth(x)).toHaveText('Produk Utama: "'+product.product_name+'"');
    // Validate reward discount promotion
    if (discount_method[x].type === 'Persentase Khusus') {
        // Validate percentage discount value
        await expect(this.page.locator(this.predefined_promotion_list_promotion_discount_promo_reward, {timeout:20000}).nth(x)).toHaveText('Diskon: ' +discount_method[x].percentage+ '%');
        } else if (discount_method[x].type === 'Buy N Get 1') {
        // Validate free bonus product
        await expect(this.page.locator(this.predefined_promotion_list_promotion_discount_promo_reward, {timeout:20000}).nth(x)).toHaveText('Buy N Get 1, Min. Pembelian: ' +discount_method[x].min_quantity+ ' barang');  
        } else if (discount_method[x].type === 'Free Bundling') {
        // Validate free bundling product
        await expect(this.page.locator(this.predefined_promotion_list_promotion_discount_promo_reward, {timeout:20000}).nth(x)).toHaveText('FREE Bundling (Gratis Produk): "'+product.product_bundling_name+'"');
        }
    }
}

async validatePromotionProductAfterChangeProductPurchaseRuleOnPromotionList(promotion_data, product, ...discount_method) {
    for (let x = 0; x < discount_method.length; x++)  {
    // Validate promotion rule on promotion list
    await expect(this.page.locator(this.predefined_promotion_list_promotion_rule, {timeout:20000}).nth(x)).toHaveText(promotion_data.promotion_rule);
    // Click see detail button for see promotion rule detail
    await this.page.click(this.predefined_promotion_list_promotion_see_detail_button, {timeout:20000});
    // Validate purchase product rule
    await expect(this.page.locator(this.predefined_promotion_list_promotion_promo_requirement, {timeout:20000}).nth(x)).toHaveText('Produk Utama: "'+product.new_product_name+'"');
    // Validate reward discount promotion
    if (discount_method[x].type === 'Persentase Khusus') {
        // Validate percentage discount value
        await expect(this.page.locator(this.predefined_promotion_list_promotion_discount_promo_reward, {timeout:20000}).nth(x)).toHaveText('Diskon: ' +discount_method[x].percentage+ '%');
        } else if (discount_method[x].type === 'Buy N Get 1') {
        // Validate free bonus product
        await expect(this.page.locator(this.predefined_promotion_list_promotion_discount_promo_reward, {timeout:20000}).nth(x)).toHaveText('Buy N Get 1, Min. Pembelian: ' +discount_method[x].min_quantity+ ' barang');  
        } else if (discount_method[x].type === 'Free Bundling') {
        // Validate free bundling product
        await expect(this.page.locator(this.predefined_promotion_list_promotion_discount_promo_reward, {timeout:20000}).nth(x)).toHaveText('FREE Bundling (Gratis Produk): "'+product.product_bundling_name+'"');
        }
    }
}

async validatePromotionSelectedPaymentRuleOnPromotionList(promotion_data, ...discount_method) {
    for (let x = 0; x < discount_method.length; x++)  {
     // Validate promotion rule on promotion list
    await expect(this.page.locator(this.predefined_promotion_list_promotion_rule, {timeout:20000}).nth(x)).toHaveText(promotion_data.promotion_rule);
    // Click see detail button for see promotion rule detail
    await this.page.click(this.predefined_promotion_list_promotion_see_detail_button, {timeout:20000});

    if (discount_method[x].payment_method === 'All') {
        // Validate all payment method rule
        await expect(this.page.locator(this.predefined_promotion_list_promotion_promo_requirement, {timeout:20000}).nth(x)).toHaveText('Pembayaran Tunai, Bank Transfer & Tempo');
    } else {
        // Validate spesific payment method rule
        await expect(this.page.locator(this.predefined_promotion_list_promotion_promo_requirement, {timeout:20000}).nth(x)).toHaveText('Pembayaran '+discount_method[x].payment_method);
    }

    if (discount_method[x].type === 'Fixed Amount') {
        // Validate discount type label
        await expect(this.page.locator(this.predefined_promotion_list_promotion_discount_tier_type, {timeout:20000}).nth(x)).toHaveText('Diskon Nominal');
        // Validate nominal discount amount
        await expect(this.page.locator(this.predefined_promotion_list_promotion_discount_promo_reward, {timeout:20000}).nth(x)).toHaveText('Diskon: Rp '+ discount_method[x].fixed_amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, "."));
        } else if (discount_method[x].type === 'Percentage') {
        // Validate discount type label
        await expect(this.page.locator(this.predefined_promotion_list_promotion_discount_tier_type, {timeout:20000}).nth(x)).toHaveText('Diskon Persentase');
        if (discount_method[x].max_discount_amount === '') {
            // Validate percentage discount value without maximum discount amount
            await expect(this.page.locator(this.predefined_promotion_list_promotion_discount_promo_reward, {timeout:20000}).nth(x)).toHaveText('Diskon: ' +discount_method[x].percentage+ '%'.toString().replace(/\B(?=(\d{3})+(?!\d))/g, "."));
        } else {
            // Validate percentage discount value with maximum discount amount
            await expect(this.page.locator(this.predefined_promotion_list_promotion_discount_promo_reward, {timeout:20000}).nth(x)).toHaveText('Diskon: ' +discount_method[x].percentage+ '%, Maks: Rp ' + discount_method[x].max_discount_amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, "."));
        }
    }
}
}

async setToggle(status, promo_name) {
    // Click toggle promotion status
    await this.page.click(this.predefined_promotion_list_promotion_promotion_status_toggle, {timeout:20000});
    if (status === 'Aktif') {
        // Validate confirmation change status content popup content
        await expect(this.page.locator(this.predefined_promotion_list_promotion_change_confirmation_popup_title, {timeout:20000})).toHaveText('Aktifkan Promosi');
        await expect(this.page.locator(this.predefined_promotion_list_promotion_change_confirmation_popup_description, {timeout:20000})).toHaveText('Apakah kamu yakin ingin mengaktifkan promosi:');
        await expect(this.page.locator(this.predefined_promotion_list_promotion_change_confirmation_popup_promotion_name, {timeout:20000})).toHaveText(promo_name);
        await expect(this.page.locator(this.predefined_promotion_list_promotion_change_confirmation_popup_active_button, {timeout:20000})).toHaveText('Ya, Aktifkan Sekarang');
        await expect(this.page.locator(this.predefined_promotion_list_promotion_change_confirmation_popup_active_button, {timeout:20000})).toBeEnabled();
        // Click active promotion button
        await this.page.click(this.predefined_promotion_list_promotion_change_confirmation_popup_active_button, {timeout:20000});
    } else {
        // Validate confirmation change status content popup content
        await expect(this.page.locator(this.predefined_promotion_list_promotion_change_confirmation_popup_title, {timeout:20000})).toHaveText('Non Aktifkan Promosi');
        await expect(this.page.locator(this.predefined_promotion_list_promotion_change_confirmation_popup_description, {timeout:20000})).toHaveText('Apakah kamu yakin ingin menon-aktifkan promosi:');
        await expect(this.page.locator(this.predefined_promotion_list_promotion_change_confirmation_popup_promotion_name, {timeout:20000})).toHaveText(promo_name);
        await expect(this.page.locator(this.predefined_promotion_list_promotion_change_confirmation_popup_active_button, {timeout:20000})).toHaveText('Ya, Non-Aktifkan Sekarang');
        await expect(this.page.locator(this.predefined_promotion_list_promotion_change_confirmation_popup_active_button, {timeout:20000})).toBeEnabled();
        // Click inactive promotion button
        await this.page.click(this.predefined_promotion_list_promotion_change_confirmation_popup_active_button, {timeout:20000});
    }
    // Validate success snackbar is shown
    await expect(this.page.locator(this.predefined_promotion_list_promotion_change_success_snackbar, {timeout:20000})).toBeVisible();
    // Validate status promotion on promotion list
    await expect(this.page.locator(this.predefined_promotion_list_promotion_promotion_status_label, {timeout:20000})).toHaveText(status);   
}

}

module.exports = { PredefinedPromotionListPage };
