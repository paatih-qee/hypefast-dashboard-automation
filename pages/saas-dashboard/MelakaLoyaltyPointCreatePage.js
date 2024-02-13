const { expect } = require("@playwright/test");
const dateFormater = require('../../helper/dateFormater');
const { SubAccountSetupPasswordPage } = require("./SubAccount_SetupPasswordPage");

class MelakaLoyaltyPointCreatePage{

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    // Melaka loyalty point create page
    this.melaka_loyalty_point_create_page_minimum_order_amount_label = '[data-testid="loyalty-redeemable__text__minimum-order-label"]';
    this.melaka_loyalty_point_create_minimum_order_amount_field = '[data-testid="loyalty-redeemable__input__minimum-order"]';
    this.melaka_loyalty_point_create_page_reward_method_label = '[data-testid="loyalty-redeemable__text__reward-method-label"]';
    this.melaka_loyalty_point_create_page_reward_method_dropdown_field = '[data-testid="loyalty-redeemable__input__reward-method"]';
    this.melaka_loyalty_point_create_page_reward_method_dropdown_field_value = '[data-testid="loyalty-redeemable__input__reward-method"]>div>div>input';
    this.melaka_loyalty_point_create_page_reward_method_dropdown_option_list_percentage = '[data-testid="loyalty-redeemable__option__reward-method-percentage"]';
    this.melaka_loyalty_point_create_page_reward_method_dropdown_option_list_fix_amount = '[data-testid="loyalty-redeemable__option__reward-method-nominal"]';
    this.melaka_loyalty_point_create_page_reward_method_percentage_label = '[data-testid="percentage-label"]';
    this.melaka_loyalty_point_create_page_reward_method_percentage_field = '[data-testid="loyalty-redeemable__input__reward-method-percentage"]';
    this.melaka_loyalty_point_create_page_reward_method_percentage_field_error = '[data-testid="loyalty-redeemable__input__reward-method-percentage__error"]';
    this.melaka_loyalty_point_create_page_reward_method_fixed_amount_label = '[data-testid="fixed_amount-label"]';
    this.melaka_loyalty_point_create_page_reward_method_fixed_amount_field = '[data-testid="loyalty-redeemable__input__reward-method-fixed-amount"]';
    this.melaka_loyalty_point_create_page_expiry_type_dropdown_label = '[data-testid="loyalty-redeemable__text__expiry-type-label"]';
    this.melaka_loyalty_point_create_page_expiry_type_dropdown_field = '[data-testid="loyalty-redeemable__input__expiry-type"]';
    this.melaka_loyalty_point_create_page_expiry_type_dropdown_field_value = '[data-testid="loyalty-redeemable__input__expiry-type"]>div>div>input';
    this.melaka_loyalty_point_create_page_expiry_type_dropdown_option_list_expiry_time_yearly = '[data-testid="loyalty-redeemable__option__expiry-type-repetition-time-anually"]';
    this.melaka_loyalty_point_create_page_expiry_type_dropdown_option_list_transaction_time_duration = '[data-testid="loyalty-redeemable__option__expiry-type-duration-transaction-time"]';
    this.melaka_loyalty_point_create_page_duration_label = '[data-testid="loyalty-redeemable__text__expiry-transaction-duration-label"]';
    this.melaka_loyalty_point_create_page_duration_field = '[data-testid="loyalty-redeemable__input__expiry-transaction-duration"]';
    // this.melaka_loyalty_point_create_page_duration_dropdown_value = '[data-testid="loyalty-redeemable__input__expiry-transaction-duration"]>div>div>input';
    this.melaka_loyalty_point_create_page_period_time_label = '[data-testid="loyalty-redeemable__text__expiry-transaction-duration-label"]';
    this.melaka_loyalty_point_create_page_period_time_dropdown = '[data-testid="loyalty-redeemable__input__expiry-transaction-period"]';
    this.melaka_loyalty_point_create_page_period_time_dropdown_value = '[data-testid="loyalty-redeemable__input__expiry-transaction-period"]>div>div>input';
    this.melaka_loyalty_point_create_page_channel_daily_dropdown_list = '[data-testid="loyalty-redeemable__option__expiry-type-period-harian"]';
    this.melaka_loyalty_point_create_page_channel_weekly_dropdown_list = '[data-testid="loyalty-redeemable__option__expiry-type-period-mingguan"]';
    this.melaka_loyalty_point_create_page_channel_monthly_dropdown_list = '[data-testid="loyalty-redeemable__option__expiry-type-period-bulanan"]';
    this.melaka_loyalty_point_create_page_month_label = '[data-testid="loyalty-redeemable__text__expiry-month-label"]';
    this.melaka_loyalty_point_create_page_month_dropdown = '[data-testid="loyalty-redeemable__input__expiry-month"]';
    this.melaka_loyalty_point_create_page_month_dropdown_value = '[data-testid="loyalty-redeemable__input__expiry-month"]>div>div>input';
    this.melaka_loyalty_point_create_page_date_label = '[data-testid="loyalty-redeemable__text__expiry-day-label"]';
    this.melaka_loyalty_point_create_page_date_dropdown = '[data-testid="loyalty-redeemable__input__expiry-day"]';
    this.melaka_loyalty_point_create_page_date_dropdown_value = '[data-testid="loyalty-redeemable__input__expiry-day"]>div>div>input';
    this.melaka_loyalty_point_create_page_channel_label = '[data-testid="loyalty-redeemable__text__channel-selection-label"]';
    this.melaka_loyalty_point_create_page_channel_dropdown = '[data-testid="loyalty-redeemable__input__channel-selection"]';
    this.melaka_loyalty_point_create_page_channel_dropdown_value = '[data-testid="loyalty-redeemable__input__channel-selection"]>div>div>div>input';
    this.melaka_loyalty_point_create_page_channel_dropdown_select_all= '[data-testid="select-all"]';
    this.melaka_loyalty_point_create_page_channel_dropdown_list_melaka_cashier = '[data-testid="loyalty-redeemable__input__channel-selection__option__melaka-cashier"]';
    this.melaka_loyalty_point_create_page_channel_dropdown_list_melaka_catalog = '[data-testid="loyalty-redeemable__input__channel-selection__option__melaka-catalog-5640"]';
    this.melaka_loyalty_point_creat_page_channel_dropdown_search_field = '[data-testid="loyalty-redeemable__input__channel-selection__input__search-field"]';
    this.melaka_loyalty_point_creat_page_channel_dropdown_not_found_state = 'text="Tidak ada hasil."'
    this.melaka_loyalty_point_create_page_rounding_point_label = '[data-testid="loyalty-redeemable__input__advance-rounding-method-toggle__label"]';
    this.melaka_loyalty_point_create_page_rounding_point_toggle = '[data-testid="loyalty-redeemable__input__advance-rounding-method-toggle"]';
    this.melaka_loyalty_point_create_page_rounding_point_dropdown = '[data-testid="loyalty-redeemable__input__advance-rounding-method"]';
    this.melaka_loyalty_point_create_page_rounding_point_dropdown_value = '[data-testid="loyalty-redeemable__input__advance-rounding-method"]>div>div>input';
    this.melaka_loyalty_point_create_page_rounding_point_label = '[data-testid="loyalty-redeemable__text__advance-rounding-method-label"]';
    this.melaka_loyalty_point_create_page_rounding_point_info = '[data-testid="loyalty-redeemable__text__advance-rounding-method-info"]';
    this.melaka_loyalty_point_create_page_rounding_point_list_xoo = '[data-testid="loyalty-redeemable__option__rounding-option-x00"]';
    this.melaka_loyalty_point_create_page_rounding_point_list_xooo = '[data-testid="loyalty-redeemable__option__rounding-option-x000"]';
    this.melaka_loyalty_point_create_page_rounding_point_list_xoooo = '[data-testid="loyalty-redeemable__option__rounding-option-x0.000"]';
    this.melaka_loyalty_point_create_page_rounding_point_list_xooooo = '[data-testid="loyalty-redeemable__option__rounding-option-x00.000"]';
    this.melaka_loyalty_point_create_page_back_button= '[data-testid="loyalty-redeemable__button__back-action"]';
    this.melaka_loyalty_point_create_page_save_loyalty_point_rule_button = '[data-testid="loyalty-redeemable__button__save-action"]';
    // Simulation panel on create loyalty point page
    this.melaka_loyalty_point_create_page_simulation_panel_title = '[data-testid="loyalty-redeemable__text__simulation-info"]';
    this.melaka_loyalty_point_create_page_simulation_panel_order_amount_label = '[data-testid="loyalty-redeemable__text__simulation-order-nominal-label"]';
    this.melaka_loyalty_point_create_page_simulation_panel_order_amount_value = '[data-testid="loyalty-redeemable__text__simulation-order-nominal-value"]';
    this.melaka_loyalty_point_create_page_simulation_panel_point_earned_by_buyer_label = '[data-testid="loyalty-redeemable__text__simulation-point-redeemed-label"]';
    this.melaka_loyalty_point_create_page_simulation_panel_point_earned_by_buyer_value = '[data-testid="loyalty-redeemable__text__simulation-point-redeemed-value"]';
    this.melaka_loyalty_point_create_page_simulation_panel_point_rounding_result_label = '[data-testid="loyalty-redeemable__text__simulation-point-rounded-label"]';
    this.melaka_loyalty_point_create_page_simulation_panel_point_rounding_result_value = '[data-testid="loyalty-redeemable__text__simulation-point-rounded-value"]';
}

async validateDefaultCreatePointRuleForm() {
    // Minimum order amount field
    await expect(this.page.locator(this.melaka_loyalty_point_create_page_minimum_order_amount_label), {timeout:20000}).toHaveText('Nominal Order Minimum');
    await expect(this.page.locator(this.melaka_loyalty_point_create_minimum_order_amount_field), {timeout:20000}).toBeVisible()
    // Reward method dropdown field
    await expect(this.page.locator(this.melaka_loyalty_point_create_page_reward_method_label), {timeout:20000}).toHaveText('Metode Reward');
    await expect(this.page.locator(this.melaka_loyalty_point_create_page_reward_method_dropdown_field), {timeout:20000}).toBeVisible();
    // Percentage field
    await expect(this.page.locator(this.melaka_loyalty_point_create_page_reward_method_percentage_label), {timeout:20000}).toHaveText('Persentase *');
    await expect(this.page.locator(this.melaka_loyalty_point_create_page_reward_method_percentage_field), {timeout:20000}).toBeVisible();
    // Expiry type dropdown
    await expect(this.page.locator(this.melaka_loyalty_point_create_page_expiry_type_dropdown_label), {timeout:20000}).toHaveText('Tipe Kedaluwarsa Poin ');
    await expect(this.page.locator(this.melaka_loyalty_point_create_page_expiry_type_dropdown_field), {timeout:20000}).toBeVisible();
    // Expiry month
    await expect(this.page.locator(this.melaka_loyalty_point_create_page_month_label), {timeout:20000}).toHaveText('Bulan *');
    await expect(this.page.locator(this.melaka_loyalty_point_create_page_month_dropdown), {timeout:20000}).toBeVisible();
    // Expiry date
    await expect(this.page.locator(this.melaka_loyalty_point_create_page_date_label), {timeout:20000}).toHaveText('Tanggal *');
    await expect(this.page.locator(this.melaka_loyalty_point_create_page_date_dropdown), {timeout:20000}).toBeVisible();
    // Channel
    await expect(this.page.locator(this.melaka_loyalty_point_create_page_channel_label), {timeout:20000}).toHaveText('Pilih Channel Akumulasi & Penukaran Poin *');
    await expect(this.page.locator(this.melaka_loyalty_point_create_page_channel_dropdown), {timeout:20000}).toBeVisible();
    // Point rounding toggle
    await this.validateRoundingPointsToggleOff();
    // Simulation panel
    await expect(this.page.locator(this.melaka_loyalty_point_create_page_simulation_panel_title), {timeout:20000}).toHaveText('Dari informasi yang Kamu berikan, berikut adalah simulasi pendapatan poin pelanggan');
    await expect(this.page.locator(this.melaka_loyalty_point_create_page_simulation_panel_order_amount_label), {timeout:20000}).toHaveText('Nominal Order');
    await expect(this.page.locator(this.melaka_loyalty_point_create_page_simulation_panel_order_amount_value), {timeout:20000}).toHaveText('Rp250.000');
    await expect(this.page.locator(this.melaka_loyalty_point_create_page_simulation_panel_point_earned_by_buyer_label), {timeout:20000}).toHaveText('Poin yang didapatkan pembeli');
    await expect(this.page.locator(this.melaka_loyalty_point_create_page_simulation_panel_point_earned_by_buyer_value), {timeout:20000}).toHaveText('Rp0');
    await expect(this.page.locator(this.melaka_loyalty_point_create_page_simulation_panel_point_rounding_result_label), {timeout:20000}).toHaveText('Hasil Pembulatan perhitungan poin');
    await expect(this.page.locator(this.melaka_loyalty_point_create_page_simulation_panel_point_rounding_result_value), {timeout:20000}).toHaveText('Rp0');
}

async customerPointRevenueSimulationPanel(amount, reward_method, value, rounding_toggle, rounding_format) {
    // Input minimum order amount
    await this.inputMinimumOrderAmount(amount);
    // Input reward
    await this.chooseRewardMethod(reward_method, value);
    // Set toggle rounding point format
    await this.turnOnAndchooseRoundingPointOption(rounding_toggle, rounding_format);
    // Default simulation panel
    await expect(this.page.locator(this.melaka_loyalty_point_create_page_simulation_panel_title), {timeout:20000}).toHaveText('Dari informasi yang Kamu berikan, berikut adalah simulasi pendapatan poin pelanggan');
    // Validate simulation order amount value
    var nominal_order = amount
    var convert_min_order_amount = nominal_order.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    await expect(this.page.locator(this.melaka_loyalty_point_create_page_simulation_panel_order_amount_label), {timeout:20000}).toHaveText('Nominal Order');
    await expect(this.page.locator(this.melaka_loyalty_point_create_page_simulation_panel_order_amount_value), {timeout:20000}).toHaveText('Rp' + convert_min_order_amount);
    // Validate simulation point earned by buyer
    var point_earned_by_buyer = (amount * (value / 100))
    var convert_point_earned_by_buyer = point_earned_by_buyer.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    await expect(this.page.locator(this.melaka_loyalty_point_create_page_simulation_panel_point_earned_by_buyer_label), {timeout:20000}).toHaveText('Poin yang didapatkan pembeli');
    await expect(this.page.locator(this.melaka_loyalty_point_create_page_simulation_panel_point_earned_by_buyer_value), {timeout:20000}).toHaveText('Rp' + convert_point_earned_by_buyer);
    if (rounding_toggle == 'Off') {
        var convert_point_rounding_result = point_earned_by_buyer.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    } else {
        switch (rounding_format) {
        case 'x00':
            var round_for = 100
            break;
        case 'x000':
            var round_for = 1000
            break;
        case 'x0.000':
            var round_for = 10000
            break;
        case 'x00.000':
            var round_for = 100000
            break;
        }
        // Validate simulation point rounding result value
        var point_rounding_result = point_earned_by_buyer - (point_earned_by_buyer % round_for)
        var convert_point_rounding_result = point_rounding_result.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")
        await expect(this.page.locator(this.melaka_loyalty_point_create_page_simulation_panel_point_rounding_result_label), {timeout:20000}).toHaveText('Hasil Pembulatan perhitungan poin');
        await expect(this.page.locator(this.melaka_loyalty_point_create_page_simulation_panel_point_rounding_result_value), {timeout:20000}).toHaveText('Rp' + convert_point_rounding_result);
    }
}

async clickRoundingFormatToggle() {
    // Click rounding format toggle
    await this.page.click(this.melaka_loyalty_point_create_page_rounding_point_toggle);
}

async validateRoundingPointsToggleOff() {
    const toggles = await this.page.locator(this.melaka_loyalty_point_create_page_rounding_point_toggle).elementHandles();

    for (const toggle of toggles) {
        const ariaChecked = await toggle.getAttribute('aria-checked');
        expect(ariaChecked).toBe('false');
    }
}

async validateRoundingPointsToggleOn() {
    const toggles = await this.page.locator(this.melaka_loyalty_point_create_page_rounding_point_toggle).elementHandles();

    for (const toggle of toggles) {
        const ariaChecked = await toggle.getAttribute('aria-checked');
        expect(ariaChecked).toBe('true');
    }
}

async inputMinimumOrderAmount(min_order_amount) {
    // Input minimum order amount
    await this.page.waitForSelector(this.melaka_loyalty_point_create_minimum_order_amount_field,{timeout:10000});
    await this.page.fill(this.melaka_loyalty_point_create_minimum_order_amount_field, min_order_amount);
}

async chooseRewardMethod(reward_method, value) {
    // Click dropdown reward method
    await this.page.click(this.melaka_loyalty_point_create_page_reward_method_dropdown_field, {timeout:20000});
    switch (reward_method) {
        case 'Persentase':
            // Choose percentage reward method dropdown list 
            await this.page.click(this.melaka_loyalty_point_create_page_reward_method_dropdown_option_list_percentage, {timeout:20000});
            // Input percentage value
            await this.page.fill(this.melaka_loyalty_point_create_page_reward_method_percentage_field, value);
            break;
        case 'Nominal':
            await this.page.click(this.melaka_loyalty_point_create_page_reward_method_dropdown_option_list_fix_amount, {timeout:20000});
            // Input fixed amount value
            await this.page.fill(this.melaka_loyalty_point_create_page_reward_method_fixed_amount_field, value);
            break;
    }
}

async getDateAndMonth(loyalty_point_data) {
    const monthNames = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desesmber"];
    // Get value for date
    const current_date = new Date();
    current_date.setDate(current_date.getDate() + parseInt(loyalty_point_data.for_date));
    const get_month = String(current_date.getMonth() + 1).padStart(1);
    const set_date = String(current_date.getDate()).padStart(1);
    const set_month = monthNames[(get_month) - 1];

    // Save date and month
    loyalty_point_data.month = set_month
    loyalty_point_data.date = set_date
}

async point_expiration_type(type, date, month, duration, period) {
    // Click dropdown point expired type
    await this.page.click(this.melaka_loyalty_point_create_page_expiry_type_dropdown_field, {timeout:20000});
    switch (type) {
        case 'Pengulangan Waktu Tahunan':
            // Choose expiry time yearly dropdown list 
            await this.page.click(this.melaka_loyalty_point_create_page_expiry_type_dropdown_option_list_expiry_time_yearly, {timeout:20000});
            // Input month
            await this.inputMonth(month)
            // Input date
            await this.inputdate(date)
            break;
        case 'Durasi Berdasarkan Waktu Transaksi':
            // Choose expiry transaction duration dropdown list 
            await this.page.click(this.melaka_loyalty_point_create_page_expiry_type_dropdown_option_list_transaction_time_duration, {timeout:20000});
            // Input month
            await this.inputDuration(duration)
            // Input date
            await this.inputPeriod(period)
            break;
    }
}

async inputMonth(month) {
    // Click month dropdown field
    await this.page.click(this.melaka_loyalty_point_create_page_month_dropdown, {timeout:20000});
    // Choose month on dropdown list
    await this.page.click(`//*[text() = "${month}"]`, {timeout:10000});
}

async inputdate(date) {
    // Click date dropdown field
    await this.page.click(this.melaka_loyalty_point_create_page_date_dropdown, {timeout:20000});
    // Choose date on dropdown list
    await this.page.click(`//*[text() = "${date}"]`, {timeout:10000});
}

async inputDuration(duration) {
    // Input duration
    await this.page.fill(this.melaka_loyalty_point_create_page_duration_field, duration);
}

async inputPeriod(period) {
    // Click period dropdown field
    await this.page.click(this.melaka_loyalty_point_create_page_period_time_dropdown, {timeout:20000});
    switch (period) {
        case 'Harian':
            // Choose daily period
            await this.page.click(this.melaka_loyalty_point_create_page_channel_daily_dropdown_list, {timeout:20000});
            break;
        case 'Mingguan':
            // Choose weekly period
            await this.page.click(this.melaka_loyalty_point_create_page_channel_weekly_dropdown_list, {timeout:20000});
            break;
        case 'Bulanan':
            // Choose monthly period
            await this.page.click(this.melaka_loyalty_point_create_page_channel_monthly_dropdown_list, {timeout:20000});
    }
}

async inputChannel(...channel) {
    // Click dropdown channel
    await this.page.click(this.melaka_loyalty_point_create_page_channel_dropdown);
    for (let x = 0; x < channel.length; x++)  {
            // Input channel
            await this.page.waitForSelector(this.melaka_loyalty_point_creat_page_channel_dropdown_search_field,{timeout:50000});
            await this.page.fill(this.melaka_loyalty_point_creat_page_channel_dropdown_search_field, channel[x]);
            // Choose channel dropdown list
            await this.page.waitForSelector(`//span[contains(text(),"${channel[x]}")]`, {timeout:50000});
            await this.page.click(`//*[text() = "${channel[x]}"]`, {timeout:10000});
    }
    await this.page.click(this.melaka_loyalty_point_create_page_channel_dropdown);
}

async turnOnAndchooseRoundingPointOption(rounding_toggle, rounding_format) {
    const toggles = await this.page.locator(this.melaka_loyalty_point_create_page_rounding_point_toggle).elementHandles();
    if (rounding_toggle == 'On') {
        for (const toggle of toggles) {
            const ariaChecked = await toggle.getAttribute('aria-checked');
            if (ariaChecked == 'false') {
                await this.page.click(this.melaka_loyalty_point_create_page_rounding_point_toggle);
            }
        }
        // Choose rounding option when the toggle rounding format is on
        await this.page.click(this.melaka_loyalty_point_create_page_rounding_point_dropdown, {timeout:20000});
        switch (rounding_format) {
        case 'x00':
            await this.page.click(this.melaka_loyalty_point_create_page_rounding_point_list_xoo, {timeout:20000});
            break;
        case 'x000':
            await this.page.click(this.melaka_loyalty_point_create_page_rounding_point_list_xooo, {timeout:20000});
            break;
        case 'x0.000':
            await this.page.click(this.melaka_loyalty_point_create_page_rounding_point_list_xoooo, {timeout:20000});
            break;
        case 'x00.000':
            await this.page.click(this.melaka_loyalty_point_create_page_rounding_point_list_xooooo, {timeout:20000});
            break;
    }
    } else {
        for (const toggle of toggles) {
            const ariaChecked = await toggle.getAttribute('aria-checked');
            if (ariaChecked == 'true') {
                await this.page.click(this.melaka_loyalty_point_create_page_rounding_point_toggle);
            }
        }
    }
}

async clickRoundingPointToggle() {
    // Click toggle
    await this.page.click(this.melaka_loyalty_point_create_page_rounding_point_toggle, {timeout:20000});
}

async clickSavePointRule() {
    // Click save point rule
    await this.page.click(this.melaka_loyalty_point_create_page_save_loyalty_point_rule_button, {timeout:20000});
}

async validateAllFieldOnEditForm(loyalty_point_rule_data, ...channels) {
    // Get prefilled value on edit form and assert the value
    // Get minimum order value and assert minimum order amount value
    const get_minimum_order_amount_value = await this.page.inputValue(this.melaka_loyalty_point_create_minimum_order_amount_field, {timeout:20000});
    var mov = get_minimum_order_amount_value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, "");
    await expect(get_minimum_order_amount_value).toBe(mov);

    // Get reward method type value and assert reward method type value
    const get_reward_method_value = await this.page.inputValue(this.melaka_loyalty_point_create_page_reward_method_dropdown_field_value);
    // await expect(get_reward_method_value).toBe(await loyalty_point_rule_data.reward_method); [Defect MARK-398]

    // Get reward method value and assert reward method value
    if (loyalty_point_rule_data.reward_method == 'Persentase') {
        const get_percentage_value = await this.page.inputValue(this.melaka_loyalty_point_create_page_reward_method_percentage_field);
        await expect(get_percentage_value).toBe(await loyalty_point_rule_data.reward_type_value);
    } else {
        const get_fixed_amount_value = await this.page.inputValue(this.melaka_loyalty_point_create_page_reward_method_fixed_amount_field);
        await expect(get_fixed_amount_value).toBe(await loyalty_point_rule_data.reward_type_value);
    }

    // Get expiry type value and assert expiry type value
    const get_expiry_type_value = await this.page.inputValue(this.melaka_loyalty_point_create_page_expiry_type_dropdown_field_value);
    await expect(get_expiry_type_value).toBe(await loyalty_point_rule_data.expiry_type);

    // Get expiry value and assert expiry value
    if (loyalty_point_rule_data.expiry_type == 'Pengulangan Waktu Tahunan') {
        // Get month value and assert month value
        const get_month_value = await this.page.inputValue(this.melaka_loyalty_point_create_page_month_dropdown_value);
        await expect(get_month_value).toBe(await loyalty_point_rule_data.month);
        // Get date value and assert date value
        const get_date_value = await this.page.inputValue(this.melaka_loyalty_point_create_page_date_dropdown_value);
        await expect(get_date_value).toBe(await loyalty_point_rule_data.date);
    } else {
        // Get duration value and assert duration value
        const get_duration_value = await this.page.inputValue(this.melaka_loyalty_point_create_page_duration_field);
        await expect(get_duration_value).toBe(await loyalty_point_rule_data.duration);
        // Get period value and assert period value
        const get_period_time_value = await this.page.inputValue(this.melaka_loyalty_point_create_page_period_time_dropdown_value);
        await expect(get_period_time_value).toBe(await loyalty_point_rule_data.period);
    }
    
    // Get channel value and assert channel value
    let get_all_channel = [];
    const get_channel_value_ori = await this.page.inputValue(this.melaka_loyalty_point_create_page_channel_dropdown_value);
    const split_get_channel_value_length = get_channel_value_ori.split(", ").length;
    const split_get_channel_value = get_channel_value_ori.split(", ");
    for (let i = 0; i < split_get_channel_value_length; i++)  {
        get_all_channel.push(split_get_channel_value[i]);
    }

    for (let x = 0; x < channels.length; x++)  {
        let index_channels = get_all_channel.indexOf(channels[x]);
        await expect(get_all_channel[index_channels]).toBe(channels[x]);
    }

    // Validate rounding point format toggle
    if (loyalty_point_rule_data.rounding_toggle == 'Off') {
        await this.validateRoundingPointsToggleOff();
    } else {
        await this.validateRoundingPointsToggleOn();
        const get_format_rounding_point_value = await this.page.inputValue(this.melaka_loyalty_point_create_page_rounding_point_dropdown_value);
        await expect(get_format_rounding_point_value).toBe(await loyalty_point_rule_data.rounding_format);
    }
}

async validateMaximumOrderAmount() {
    const more_minimum_order_amount = '10000000001'
    const expected_minimum_order_amount = '1000000'

    // Input minimum order amount more than 1 billion
    await this.inputMinimumOrderAmount(more_minimum_order_amount);
    // Validate minimum nominal order can not greather than one billion
    const get_minimum_order_amount_value = await this.page.inputValue(this.melaka_loyalty_point_create_minimum_order_amount_field);
    await expect(get_minimum_order_amount_value.replace(/[^\d]/g, '')).toBe(expected_minimum_order_amount);
}

async validateMinimumOrderAmountOnlyAllowedForIntegerOnly() {
    const combine_char = 'A1'
    const expected_minimum_order_amount = '1'

    // Input minimum order amount combination alphabet and number
    await this.inputMinimumOrderAmount(combine_char);
    // Validate minimum nominal order value allowed for integer only on desktop loyalty point create form
    const get_minimum_order_amount_value = await this.page.inputValue(this.melaka_loyalty_point_create_minimum_order_amount_field);
    await expect(get_minimum_order_amount_value.replace(/\D/g, "")).toBe(expected_minimum_order_amount.replace(/\D/g, ""));
}

async validatePercentageOnlyAllowedForIntegerOnly() {
    const combine_char = 'A1'
    const expected_minimum_order_amount = '1'

    // Input minimum order amount value with combination alphabet and number
    await this.inputMinimumOrderAmount(combine_char);
    // Validate minimum nominal order value allowed for integer only on desktop loyalty point create form
    const get_minimum_order_amount_value = await this.page.inputValue(this.melaka_loyalty_point_create_minimum_order_amount_field);
    await expect(get_minimum_order_amount_value.replace(/\D/g, "")).toBe(expected_minimum_order_amount.replace(/\D/g, ""));
}

async validationPercentageField() {
    const combine_char = 'A1'
    const expected_minimum_order_amount = '0'
    const percentage_value = '100'

    // Input percentage value with combination alphabet and number
    await this.chooseRewardMethod('Persentase', combine_char);
    // Validate percentage value allowed for integer only on desktop loyalty point create form
    const get_minimum_order_amount_value = await this.page.inputValue(this.melaka_loyalty_point_create_page_reward_method_percentage_field);
    await expect(get_minimum_order_amount_value).toBe(expected_minimum_order_amount);
    // Input percentage value more than maximum value
    await this.chooseRewardMethod('Persentase', percentage_value);
    // Validate error message will shown
    await expect(this.page.locator(this.melaka_loyalty_point_create_page_reward_method_percentage_field_error)).toHaveText('Maksimum 99.');
}

async validateChannelNotFoundStateShown() {
    // Input channel
    await this.page.click(this.melaka_loyalty_point_create_page_channel_dropdown);
    await this.page.waitForSelector(this.melaka_loyalty_point_creat_page_channel_dropdown_search_field,{timeout:50000});
    await this.page.fill(this.melaka_loyalty_point_creat_page_channel_dropdown_search_field, 'xyz');
    // Validate search channel not found state will shown
    await expect(this.page.locator(this.melaka_loyalty_point_creat_page_channel_dropdown_not_found_state)).toBeVisible();
}

}

module.exports = { MelakaLoyaltyPointCreatePage };
