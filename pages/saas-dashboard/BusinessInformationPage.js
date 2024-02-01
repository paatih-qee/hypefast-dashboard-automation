const { expect } = require("@playwright/test");

class BusinessInformationPage {

    constructor(page){
        this.page = page;
        this.env = process.env.ENV;
        this.url = process.env[this.env+'_SAAS_DASHBOARD_URL'];
        // components
        this.business_info_title = '[data-testid="business-information__text__title"]';
        this.business_info_description = '[data-testid="business-information__text__description"]';
        this.business_info_notif_icon = '[data-testid="business-information__notification__icon"]';
        this.business_info_notif_text_content = '[data-testid="business-information-notification__content"]';
        this.product_type_dropdown = '[data-testid="business-information__dropdown-sold-product-type"]';
        this.selling_channels_dropdown = '[data-testid="business-information__dropdown-selling-channels"]';
        this.order_per_month_dropdown = '[data-testid="business-information__dropdown-order-per-month"]';
        this.address_field = '[data-testid="business-information__input-full-address"]';
        this.province_dropdown = '[data-testid="business-information__dropdown-provincies"]';
        this.city_dropdown = '[data-testid="business-information__dropdown-cities"]';
        this.kode_pos_field = '[data-testid="business-information__input-zip-codes"]';
        this.save_button = '[data-testid="business-information__button__save-information"]';
        this.skip_text = '[data-testid="business-information__text__skip"]';
    }

    async validateBusinessInfoPage(businessType){
        await this.page.locator(this.business_info_title).waitFor();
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
                await expect(this.page.locator(this.city_dropdown)).toBeVisible();
                await expect(this.page.locator(this.kode_pos_field)).toBeVisible();
                await expect(this.page.locator(this.product_type_dropdown)).toBeVisible();
                await expect(this.page.locator(this.order_per_month_dropdown)).toBeVisible();
                break;
            case "distributor":
                await expect(this.page.locator(this.address_field)).toBeVisible();
                await expect(this.page.locator(this.province_dropdown)).toBeVisible();
                await expect(this.page.locator(this.city_dropdown)).toBeVisible();
                await expect(this.page.locator(this.kode_pos_field)).toBeVisible();
                await expect(this.page.locator(this.product_type_dropdown)).toBeVisible();
                await expect(this.page.locator(this.order_per_month_dropdown)).toBeVisible();
                break;
            case "brand":
                await expect(this.page.locator(this.address_field)).toBeVisible();
                await expect(this.page.locator(this.province_dropdown)).toBeVisible();
                await expect(this.page.locator(this.city_dropdown)).toBeVisible();
                await expect(this.page.locator(this.kode_pos_field)).toBeVisible();
                await expect(this.page.locator(this.product_type_dropdown)).toBeVisible();
                await expect(this.page.locator(this.selling_channels_dropdown)).toBeVisible();
                await expect(this.page.locator(this.order_per_month_dropdown)).toBeVisible();
                break;
            default:
                console.log("please input business type");
                break;
        }
        // await expect(this.page.locator(this.save_button)).toBeDisabled();
        // await expect(this.page.locator(this.skip_text)).toBeVisible();
    }

    async fillBusinessInfoForOnlineSeller(){
        await this.page.locator(this.product_type_dropdown).selectOption('Peralatan Dapur');
        await this.page.locator(this.selling_channels_dropdown).select_option('Tokopedia');
        await this.page.locator(this.order_per_month_dropdown).select_option('101 - 500 Order/bulan');
        await this.page.click(this.save_button, {timeout: 10000});
    }

    async fillBusinessInfoForTokoRetail(){
        await this.page.fill(this.address_field, 'Jalan ABC No 123 Toko Retail');
        await this.page.locator(this.province_dropdown).select_option('DKI JAKARTA');
        await this.page.locator(this.city_dropdown).select_option('KOTA JAKARTA TIMUR');
        await this.page.fill(this.kode_pos_field, '13890');
        await this.page.locator(this.product_type_dropdown).select_option('Peralatan Dapur');
        await this.page.locator(this.order_per_month_dropdown).select_option('101 - 500 Order/bulan');
        await this.page.click(this.save_button, {timeout: 10000});
    }

    async fillBusinessInfoForDistributor(){
        await this.page.fill(this.address_field, 'Jalan ABC No 123 Distributor');
        await this.page.locator(this.province_dropdown).select_option('DKI JAKARTA');
        await this.page.locator(this.city_dropdown).select_option('KOTA JAKARTA TIMUR');
        await this.page.fill(this.kode_pos_field, '13890');
        await this.page.locator(this.product_type_dropdown).select_option('Peralatan Dapur');
        await this.page.locator(this.order_per_month_dropdown).select_option('501 - 2500 Order/bulan');
        await this.page.click(this.save_button, {timeout: 10000});
    }

    async fillBusinessInfoForBrand(){
        await this.page.fill(this.address_field, 'Jalan ABC No 123 Brand');
        await this.page.locator(this.province_dropdown).select_option('DKI JAKARTA');
        await this.page.locator(this.city_dropdown).select_option('KOTA JAKARTA TIMUR');
        await this.page.fill(this.kode_pos_field, '13890');
        await this.page.locator(this.product_type_dropdown).select_option('Pakaian Pria');
        await this.page.locator(this.order_per_month_dropdown).select_option('501 - 2500 Order/bulan');
        await this.page.click(this.save_button, {timeout: 10000});
    }

    async validateRedirectToMarketplaceConnectionFromBizInfo(){
        await expect(this.page).toHaveURL(/.\/marketplace-connections/);
    }

    async validateRedirectToMainDashboardFromBizInfo(){
        await expect(this.page).toHaveURL(/.\//);
    }

    async skipBusinessInfo(){
        await this.page.click(this.skip_text, {timeout: 10000});
    }

    async closePage(){
        await this.page.close();
    }

    async fillProductType(productType){
        let listProductType = productType;
        await this.page.waitForSelector(this.product_type_dropdown);
        await this.page.click(this.product_type_dropdown);
        for (const option of listProductType) {
            await this.page.getByText(option).click({timeout: 10000});
        }
        await this.page.click(this.product_type_dropdown);

    }

    async fillSellingChannels(sellingChannels){
        let listSellingChannels = sellingChannels;
        await this.page.waitForSelector(this.selling_channels_dropdown);
        await this.page.click(this.selling_channels_dropdown);
        for (const option of listSellingChannels) {
            await this.page.getByText(option).click({timeout: 10000});
        }
        await this.page.click(this.selling_channels_dropdown);
    }

    async fillOrderPerMonth(orderPerMonth){
        await this.page.waitForSelector(this.order_per_month_dropdown);
        await this.page.click(this.order_per_month_dropdown);
        await this.page.getByText(orderPerMonth).click({timeout: 10000});
        await this.page.click(this.order_per_month_dropdown);
    }

    async fillAddressField(address){
        await this.page.waitForSelector(this.address_field);
        await this.page.fill(this.address_field, address);
    }

    async fillProvince(province){
        await this.page.waitForSelector(this.province_dropdown);
        await this.page.click(this.province_dropdown, {timeout: 10000});
        await this.page.getByText(province).click();
        await this.page.waitForTimeout(1000);
    }

    async fillCity(city){
        await this.page.waitForSelector(this.city_dropdown);
        await this.page.click(this.city_dropdown, {timeout: 10000});
        await this.page.getByText(city).click();
    }

    async fillPostalCode(postalCode){
        await this.page.waitForSelector(this.kode_pos_field);
        await this.page.fill(this.kode_pos_field, postalCode);
    }

    async clickSaveButton(){
        await this.page.click(this.save_button, {timeout: 10000});
    }
}

module.exports = {BusinessInformationPage};