const { expect } = require("@playwright/test");
const dateFormater = require('../../helper/dateFormater');

class MelakaLoyaltyPointDetailPage{

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    // Melaka loyalty point detail
    this.melaka_loyalty_point_detail_page_breadcrumb = '[data-testid="loyalty-redeemable__text__page-title"]';
    this.melaka_loyalty_point_detail_page_empty_state_description = '[data-testid="loyalty-redeemable__title__empty-state"]';
    this.melaka_loyalty_point_detail_page_create_loyalty_point_rule_button = '[data-testid="loyalty-redeemable__button__create-rule"]';
    this.melaka_loyalty_point_detail_page_edit_loyalty_point_rule_button = '[data-testid="loyalty-redeemable__button__update-rules"]';
    this.melaka_loyalty_point_detail_page_status_point_toggle = '[data-testid="loyalty-redeemable__input__toggle-point"]';
    this.melaka_loyalty_point_detail_page_status_point_value = '[data-testid="loyalty-redeemable__text__point-status"]';
    this.melaka_loyalty_point_detail_page_minimum_order_amount_label = '[data-testid="loyalty-redeemable__text__nominal-order__label"]';
    this.melaka_loyalty_point_detail_page_minimum_order_amount_value = '[data-testid="loyalty-redeemable__text__nominal-order__value"]';
    this.melaka_loyalty_point_detail_page_reward_method_label = '[data-testid="loyalty-redeemable__text__reward-method__label"]';
    this.melaka_loyalty_point_detail_page_reward_method_value = '[data-testid="loyalty-redeemable__text__reward-method__value"]';
    this.melaka_loyalty_point_detail_page_reward_method_percentage_label = '[data-testid="loyalty-redeemable__text__reward__label"]';
    this.melaka_loyalty_point_detail_page_reward_method_percentage_value = '[data-testid="loyalty-redeemable__text__reward__value"]';
    this.melaka_loyalty_point_detail_page_reward_method_fixed_amount_label = '[data-testid="loyalty-redeemable__text__reward__label"]';
    this.melaka_loyalty_point_detail_page_reward_method_fixed_amount_value = '[data-testid="loyalty-redeemable__text__reward__value"]';
    this.melaka_loyalty_point_detail_page_expiry_type_label = '[data-testid="loyalty-redeemable__text__point-expiry-type__label"]';
    this.melaka_loyalty_point_detail_page_expiry_type_value = '[data-testid="loyalty-redeemable__text__point-expiry-type__value"]';
    this.melaka_loyalty_point_detail_page_month_label = '[data-testid="loyalty-redeemable__text__point-expiry-type-month__label"]';
    this.melaka_loyalty_point_detail_page_month_value = '[data-testid="loyalty-redeemable__text__point-expiry-type-month__value"]';
    this.melaka_loyalty_point_detail_page_date_label = '[data-testid="loyalty-redeemable__text__point-expiry-type-date__label"]';
    this.melaka_loyalty_point_detail_page_date_value = '[data-testid="loyalty-redeemable__text__point-expiry-type-date__value"]';
    this.melaka_loyalty_point_detail_page_duration_label = '[data-testid="loyalty-redeemable__text__duration__label"]';
    this.melaka_loyalty_point_detail_page_duration_value = '[data-testid="loyalty-redeemable__text__duration__value"]';
    this.melaka_loyalty_point_detail_page_period_label = '[data-testid="loyalty-redeemable__text__time-period__label"]';
    this.melaka_loyalty_point_detail_page_period_value = '[data-testid="loyalty-redeemable__text__time-period__value"]';
    this.melaka_loyalty_point_detail_page_channel_label = '[data-testid="loyalty-redeemableloyalty-redeemable__text__channel__label"]';
    this.melaka_loyalty_point_detail_page_channel_value = '[data-testid="loyalty-redeemableloyalty-redeemable__text__channel__value"]';
    this.melaka_loyalty_point_detail_page_expiry_type_dropdown_label = '[data-testid="loyalty-redeemable__text__point-expiry-type__label"]';
    this.melaka_loyalty_point_detail_page_expiry_type_dropdown_value = '[data-testid="loyalty-redeemable__text__point-expiry-type__value"]';
    this.melaka_loyalty_point_detail_page_rounding_point_label = '[data-testid="loyalty-redeemable__text__rounding-option__label"]';
    this.melaka_loyalty_point_detail_page_rounding_point_value = '[data-testid="loyalty-redeemable__text__rounding-option__value"]';
    this.melaka_loyalty_point_detail_loyalty_point_date_updated = '[data-testid="melaka-loyalty-point-detail__text__loyalty-point-date-updated"]';
    this.predefined_promotion_create_promotion_rule_label = '[data-testid="melaka-promo__text__promotion-rule-title"]';
    // Simulation panel on create loyalty point page
    this.melaka_loyalty_point_detail_page_simulation_panel_title = '[data-testid="loyalty-redeemable__text__simulation-info"]';
    this.melaka_loyalty_point_detail_page_simulation_panel_order_amount_label = '[data-testid="loyalty-redeemable__text__simulation-order-nominal-label"]';
    this.melaka_loyalty_point_detail_page_simulation_panel_order_amount_value = '[data-testid="loyalty-redeemable__text__simulation-order-nominal-value"]';
    this.melaka_loyalty_point_detail_page_simulation_panel_point_earned_by_buyer_label = '[data-testid="loyalty-redeemable__text__simulation-point-redeemed-label"]';
    this.melaka_loyalty_point_detail_page_simulation_panel_point_earned_by_buyer_value = '[data-testid="loyalty-redeemable__text__simulation-point-redeemed-value"]';
    this.melaka_loyalty_point_detail_page_simulation_panel_point_rounding_result_label = '[data-testid="loyalty-redeemable__text__simulation-point-rounded-label"]';
    this.melaka_loyalty_point_detail_page_simulation_panel_point_rounding_result_value = '[data-testid="loyalty-redeemable__text__simulation-point-rounded-value"]';
    // Blanket popup on mobile view
    this.melaka_loyalty_point_detail_page_popup_blanket_title = '[data-testid="popup__blanket__title"]';
    this.melaka_loyalty_point_detail_page_popup_blanket_description = '[data-testid="popup__blanket__text"]';
    this.melaka_loyalty_point_detail_page_popup_blanket_beranda_button = '[data-testid="popup__blanket__button"]';
    // Disclaimer popup
    this.melaka_loyalty_point_detail_page_popup_disclaimer_title = '[data-testid="loyalty-redeemable-disclaimer__text__title"]';
    this.melaka_loyalty_point_detail_page_popup_disclaimer_desc = '[data-testid="loyalty-redeemable-disclaimer__text__desc"]';
    this.melaka_loyalty_point_detail_page_popup_disclaimer_continue_button = '[data-testid="loyalty-redeemable-disclaimer__button__primary"]';   
    this.melaka_loyalty_point_detail_page_popup_disclaimer_close_button = '[data-testid="__close"]';   
}

async validateDisclaimerPopupCreateFirstTimeLoyaltyPointRule() {
    const tnc_popup_title = 'Disclaimer'
    const tnc_popup_description = 'Anda memahami bahwa untuk menggunakan fitur ini, Anda mungkin perlu mengungkapkan data pribadi pelanggan dan/atau mitra Anda kepada kami. Anda menjamin kepada kami bahwa: (i) Anda telah mendapatkan persetujuan yang diperlukan dari pelanggan dan/atau mitra Anda sebelum Anda mengungkapkan data pribadi pelanggan dan/atau mitra Anda kepada kami; dan (ii) Anda akan membebaskan kami dari segala tuntutan dari pelanggan dan/atau mitra Anda atas penggunaan data pribadi mereka untuk tujuan fitur ini.'

    // Click create loyalty point rule button on detail page
    await this.page.click(this.melaka_loyalty_point_detail_page_create_loyalty_point_rule_button, {timeout:20000});
    // Assert tnc popup title
    await this.page.waitForSelector(this.melaka_loyalty_point_detail_page_popup_disclaimer_title,{timeout:2000});
    await expect(this.page.locator(this.melaka_loyalty_point_detail_page_popup_disclaimer_title)).toHaveText(tnc_popup_title);
    // Assert tnc popup description
    await expect(this.page.locator(this.melaka_loyalty_point_detail_page_popup_disclaimer_desc)).toHaveText(tnc_popup_description);
    // Validate continue button is enable
    await expect(this.page.locator(this.melaka_loyalty_point_detail_page_popup_disclaimer_continue_button)).toBeEnabled();
    // Click close button
    await this.page.click(this.melaka_loyalty_point_detail_page_popup_disclaimer_close_button);
    // Validate popup will be dismiss after click close button
    await expect(this.page.locator(this.melaka_loyalty_point_detail_page_popup_disclaimer_title)).not.toBeVisible();
    // Click create loyalty point rule button on detail page
    await this.page.click(this.melaka_loyalty_point_detail_page_create_loyalty_point_rule_button, {timeout:20000});
    // Validate after click continue button popup will be dismiss and redirect to the create loyalty point rule page
    await this.page.waitForSelector(this.melaka_loyalty_point_detail_page_popup_disclaimer_continue_button,{timeout:10000});
    await this.page.click(this.melaka_loyalty_point_detail_page_popup_disclaimer_continue_button);
    await expect(this.page).toHaveURL(/.*\/setting/);
}

async validateNoLoyaltyPointEmptyState() {
    // Validate breadcrumb loyalty detail page
    await expect(this.page.locator(this.melaka_loyalty_point_detail_page_breadcrumb, {timeout:20000})).toHaveText('Poin Loyalti');
    // Validate loyalty point rule empty state description
    await expect(this.page.locator(this.melaka_loyalty_point_detail_page_empty_state_description, {timeout:20000})).toHaveText('Belum ada pengaturan Poin Loyalti');
    // Validate create loyalty point rule button is enable
    await expect(this.page.locator(this.melaka_loyalty_point_detail_page_create_loyalty_point_rule_button, {timeout:20000})).toBeEnabled();
}

async clickCreateLoyaltyPointRuleButton() {
    // Click create loyalty point rule button on detail page
    await this.page.click(this.melaka_loyalty_point_detail_page_create_loyalty_point_rule_button, {timeout:20000});
    // Click continue button from disclaimer popup
    await this.clickContinueFromDisclaimerPopup();
}

async clickEditLoyaltyPointRuleButton() {
    // Click create loyalty point rule button on detail page
    await this.page.click(this.melaka_loyalty_point_detail_page_edit_loyalty_point_rule_button, {timeout:20000});
}

async clickContinueFromDisclaimerPopup() {
    // Click continue button from disclaimer popup
    await this.page.click(this.melaka_loyalty_point_detail_page_popup_disclaimer_continue_button, {timeout:20000});
}

async validateStatusRultOnDetailPage(status) {
    // Validate status loyalty point rule on detail page
    await expect(this.page.locator(this.melaka_loyalty_point_detail_page_status_point_value, {timeout:20000})).toHaveText(status);
}

async validateEditButtonOnDetailPage() {
    // Validate edit rule button is enable on detail page
    await expect(this.page.locator(this.melaka_loyalty_point_detail_page_edit_loyalty_point_rule_button), {timeout:20000}).toBeEnabled();
}

async validateCreateButtonOnDetailPage(status) {
    switch (status) {
        case 'Enable':
            // Validate edit rule button is enable on detail page
            await expect(this.page.locator(this.melaka_loyalty_point_detail_page_create_loyalty_point_rule_button), {timeout:20000}).toBeEnabled();
            break;
        case 'Disable':
            // Validate edit rule button is disable on detail page
            await expect(this.page.locator(this.melaka_loyalty_point_detail_page_create_loyalty_point_rule_button), {timeout:20000}).toBeDisabled();
            break;
    }
}

async validateEditButtonOnDetailPage(status) {
    switch (status) {
        case 'Enable':
            // Validate edit rule button is enable on detail page
    await expect(this.page.locator(this.melaka_loyalty_point_detail_page_edit_loyalty_point_rule_button), {timeout:20000}).toBeEnabled();
            break;
        case 'Disable':
            // Validate edit rule button is disable on detail page
    await expect(this.page.locator(this.melaka_loyalty_point_detail_page_edit_loyalty_point_rule_button), {timeout:20000}).toBeDisabled();
            break;
    }
}

async validateMinimumOrderAmountOnDetailPage(amount) {
    var mov = amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");

    // Validate minimum order amount rule on detail page
    await expect(this.page.locator(this.melaka_loyalty_point_detail_page_minimum_order_amount_label, {timeout:20000})).toHaveText('Nominal Order Minimum');
    await expect(this.page.locator(this.melaka_loyalty_point_detail_page_minimum_order_amount_value, {timeout:20000})).toHaveText('Rp ' + mov);
}

async validateRewardMethodOnDetailPage(reward_type, value) {
    // Validate reward type on detail page
    await expect(this.page.locator(this.melaka_loyalty_point_detail_page_reward_method_label, {timeout:20000})).toHaveText('Metode Reward');
    await expect(this.page.locator(this.melaka_loyalty_point_detail_page_reward_method_value), {timeout:20000}).toHaveText(reward_type);
    // Validate reward type value on detail page
    switch (reward_type) {
        case 'Persentase':
            await expect(this.page.locator(this.melaka_loyalty_point_detail_page_reward_method_percentage_label, {timeout:20000})).toHaveText(reward_type);
            await expect(this.page.locator(this.melaka_loyalty_point_detail_page_reward_method_percentage_value), {timeout:20000}).toHaveText(value+'%');
            break;
        case 'Nominal':
            var value_currency = amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
            await expect(this.page.locator(this.melaka_loyalty_point_detail_page_reward_method_fixed_amount_label, {timeout:20000})).toHaveText(reward_type);
            await expect(this.page.locator(this.melaka_loyalty_point_detail_page_reward_method_fixed_amount_value), {timeout:20000}).toHaveText('Rp ' + value_currency);
            break;
    }
}

async validateExpiryTypeOnDetailPage(expiry_type, date, month, duration, period) {
    // Validate expiry type on detail page
    await expect(this.page.locator(this.melaka_loyalty_point_detail_page_expiry_type_dropdown_label, {timeout:20000})).toHaveText('Tipe Kedaluwarsa Poin');
    await expect(this.page.locator(this.melaka_loyalty_point_detail_page_expiry_type_dropdown_value, {timeout:20000})).toHaveText(expiry_type);
    // Validate reward type value on detail page
    switch (expiry_type) {
        case 'Pengulangan Waktu Tahunan':
            // Month
            await expect(this.page.locator(this.melaka_loyalty_point_detail_page_month_label, {timeout:20000})).toHaveText('Bulan');
            await expect(this.page.locator(this.melaka_loyalty_point_detail_page_month_value, {timeout:20000})).toHaveText(month);
            // Date
            await expect(this.page.locator(this.melaka_loyalty_point_detail_page_date_label, {timeout:20000})).toHaveText('Setiap Tanggal');
            await expect(this.page.locator(this.melaka_loyalty_point_detail_page_date_value, {timeout:20000})).toHaveText(date);
            break;
        case 'Durasi Berdasarkan Waktu Transaksi':
            // Duration
            await expect(this.page.locator(this.melaka_loyalty_point_detail_page_duration_label, {timeout:20000})).toHaveText('Durasi');
            await expect(this.page.locator(this.melaka_loyalty_point_detail_page_duration_value), {timeout:20000}).toHaveText(duration);
            // Period
            await expect(this.page.locator(this.melaka_loyalty_point_detail_page_period_label, {timeout:20000})).toHaveText('Periode Waktu');
            await expect(this.page.locator(this.melaka_loyalty_point_detail_page_period_value), {timeout:20000}).toHaveText(period);
            break;
    }
}

async validateChannelOnDetailPage(...channels) {
    // Validate channel on detail page
    await expect(this.page.locator(this.melaka_loyalty_point_detail_page_channel_label, {timeout:20000})).toHaveText('Channel Akumulasi & Penukaran Poin');
    // get channel in list
    let channel_list = await this.getListChannelOnDetailPage();
    // validate channels on detail page
    for (let x = 0; x < channels.length; x++)  {
        let index_channels = channel_list.indexOf(await channels[x]);
        await expect(this.page.locator(this.melaka_loyalty_point_detail_page_channel_value).nth(index_channels)).toHaveText(await channels[x]);
    }
}

async getListChannelOnDetailPage() {
    let channel_list = [];
    await this.page.locator(this.melaka_loyalty_point_detail_page_channel_value).first().waitFor();
    let channelNumbers = await this.page.locator(this.melaka_loyalty_point_detail_page_channel_value).count();
    // get channel in list
    for (let i = 0; i < channelNumbers; i++)  {
        channel_list.push(await this.page.locator(this.melaka_loyalty_point_detail_page_channel_value).nth(i).textContent());
    }
    return channel_list
}

async validateRoundingPoinOnDetailPage(rounding_toggle, rounding_format) {
    if (rounding_toggle == 'Off') {
        // Rounding point label and value are not visible on detail page
        await expect(this.page.locator(this.melaka_loyalty_point_detail_page_rounding_point_label, {timeout:20000})).not.toBeVisible();
        await expect(this.page.locator(this.melaka_loyalty_point_detail_page_rounding_point_value), {timeout:20000}).not.toBeVisible();
    } else {
        // Validate rounding type on detail page
        await expect(this.page.locator(this.melaka_loyalty_point_detail_page_rounding_point_label, {timeout:20000})).toHaveText('Pembulatan Poin');

        switch (rounding_format) {
            case 'x00':
                await expect(this.page.locator(this.melaka_loyalty_point_detail_page_rounding_point_value), {timeout:20000}).toHaveText('Ratusan ('+ rounding_format +')');
                break;
            case 'x000':
                await expect(this.page.locator(this.melaka_loyalty_point_detail_page_rounding_point_value), {timeout:20000}).toHaveText('Ribuan ('+ rounding_format +')');
                break;
            case 'x0.000':
                await expect(this.page.locator(this.melaka_loyalty_point_detail_page_rounding_point_value), {timeout:20000}).toHaveText('Ratusan Ribu ('+ rounding_format +')');
                break;
            case 'x00.000':
                await expect(this.page.locator(this.melaka_loyalty_point_detail_page_rounding_point_value), {timeout:20000}).toHaveText('Puluhan Ribu ('+ rounding_format +')');
                break;
        }
    }
}

async validateLoyaltyPointBlanket() {
    const loyalty_point_blanket_title = 'Rasakan Pengalaman Terbaik Menggunakan Fitur Ini di Desktop'
    const loyalty_point_blanket_description = 'Untuk mengakses fitur ini, kamu bisa membukanya melalui komputer / laptop (desktop web).'

    // Validate content pos blanket on mobile phone
    await expect(this.page.locator(this.melaka_loyalty_point_detail_page_popup_blanket_title, {timeout:20000})).toHaveText(loyalty_point_blanket_title);
    await expect(this.page.locator(this.melaka_loyalty_point_detail_page_popup_blanket_description, {timeout:20000})).toHaveText(loyalty_point_blanket_description);
    // Validate url redirection after user click go to beranda button
    await this.page.click(this.melaka_loyalty_point_detail_page_popup_blanket_beranda_button, {timeout:20000});

    // Validate content pos blanket on mobile phone is not shown after user click go to beranda button
    await expect(this.page.locator(this.melaka_loyalty_point_detail_page_popup_blanket_title, {timeout:20000})).not.toBeVisible();
    await expect(this.page.locator(this.melaka_loyalty_point_detail_page_popup_blanket_description, {timeout:20000})).not.toBeVisible();
}

async changeStatusAndValidateTheNewStatuspointLoyaltyRule() {    
    await this.page.waitForTimeout(2000);
    const active_status_label = await this.page.locator(this.melaka_loyalty_point_detail_page_status_point_value, {timeout:20000}).isVisible();
    if (active_status_label === true) {
        console.log("Active to Inactive")
        await this.page.click(this.melaka_loyalty_point_detail_page_status_point_toggle, {timeout:20000});
        // Validate status label is hidden after user turn off the toggle
        await expect(this.page.locator(this.melaka_loyalty_point_detail_page_status_point_value, {timeout:20000})).not.toBeVisible();
    } else {
        console.log("Inctive to Active")
        await this.page.click(this.melaka_loyalty_point_detail_page_status_point_toggle, {timeout:20000});
        // Validate status label is hidden after user turn off the toggle
        await expect(this.page.locator(this.melaka_loyalty_point_detail_page_status_point_value, {timeout:20000})).toBeVisible();
    }
}

}

module.exports = { MelakaLoyaltyPointDetailPage };
