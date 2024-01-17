const { expect } = require("@playwright/test");

class BusinessInformationPage {

    constructor(page){
        this.page = page;
        this.env = process.env.ENV;
        this.url = process.env[this.env+'_SAAS_DASHBOARD_URL'];
        // components
        this.business_info_title = '[data-testid="business-information__title"]';
        this.business_info_description = '[data-testid="business-information__description"]';
        this.business_info_notif_icon = '[data-testid="business-information__notification__icon"]';
        this.business_info_notif_text_content = '[data-testid="business-information__notification__content"]';
        this.product_type_dropdown = '[data-testid="business-information__dropdown-sold-product-type"]';
        this.selling_channels_dropdown = '[data-testid="business-information__dropdown-selling-channels"]';
        this.order_per_month_dropdown = '[data-testid="business-information__dropdown-order-per-month"]';
        this.address_field = '[data-testid="business-information__input-full-address"]';
        this.province_dropdown = '[data-testid="business-information__dropdown-provincies"]';
        this.city_dropdown = '[data-testid="business-information__dropdown-cities"]';
        this.kode_pos_field = '[data-testid="business-information__input-zip-code"]';
        this.save_button = '[data-testid="business-information__button__save-information"]';
        this.skip_text = '[data-testid="business-information__text__skip"]';
    }

    async validateBusinessInfoPage(businessType){
        await expect(this.page.locator(this.business_info_title)).toHaveText("Informasi Bisnis");
        await expect(this.page.locator(this.business_info_description)).toHaveText("Bantu kami mengenali bisnis kamu lebih jauh, agar kami dapat meningkatkan pengalaman penggunaan fitur di Melaka!");
        switch(businessType) {
            case "online seller":
                await expect(this.page.locator(this.product_type_dropdown)).toBeVisible();
                await expect(this.page.locator(this.selling_channels_dropdown)).toBeVisible();
                await expect(this.page.locator(this.order_per_month_dropdown)).toBeVisible();
                break;
            case "toko retail":
                await expect(this.page.locator(this.address_field)).toBeVisible();
                await expect(this.page.locator(this.province_dropdown)).toBeVisible();
                await expect(this.page.locator(this.city_dropdown)).toBeDisabled();
                await expect(this.page.locator(this.kode_pos_field)).toBeVisible();
                await expect(this.page.locator(this.product_type_dropdown)).toBeVisible();
                await expect(this.page.locator(this.order_per_month_dropdown)).toBeVisible();
                break;
            case "distributor":
                await expect(this.page.locator(this.address_field)).toBeVisible();
                await expect(this.page.locator(this.province_dropdown)).toBeVisible();
                await expect(this.page.locator(this.city_dropdown)).toBeDisabled();
                await expect(this.page.locator(this.kode_pos_field)).toBeVisible();
                await expect(this.page.locator(this.product_type_dropdown)).toBeVisible();
                await expect(this.page.locator(this.order_per_month_dropdown)).toBeVisible();
                break;
            case "brand":
                await expect(this.page.locator(this.address_field)).toBeVisible();
                await expect(this.page.locator(this.province_dropdown)).toBeVisible();
                await expect(this.page.locator(this.city_dropdown)).toBeDisabled();
                await expect(this.page.locator(this.kode_pos_field)).toBeVisible();
                await expect(this.page.locator(this.product_type_dropdown)).toBeVisible();
                await expect(this.page.locator(this.selling_channels_dropdown)).toBeVisible();
                await expect(this.page.locator(this.order_per_month_dropdown)).toBeVisible();
                break;
            default:
                console.log("please input business type");
                break;
        }
        await expect(this.page.locator(this.save_button)).toBeDisabled();
        await expect(this.page.locator(this.skip_text)).toBeVisible();
    }
}

module.exports = {BusinessInformationPage};