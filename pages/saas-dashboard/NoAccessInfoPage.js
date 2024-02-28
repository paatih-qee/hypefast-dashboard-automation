const { expect } = require("@playwright/test");

class NoAccessInfoPage {

    constructor(page){
        this.page = page;
        this.no_access_info_page_image = '[data-testid="no-access-info__img__img-no-access-info"]';
        this.no_access_info_text_title = '[data-testid="no-access-info__text__title"]';
        this.no_access_info_text_subtitle = '[data-testid="no-access-info__text__subtitle"]';
        this.no_access_info_button_kembali = '[data-testid="no-access-info__button__kembali-ke-halaman-sebelumnya"]';
    }

    async validateNoAccessInfoPage(){
        await this.page.waitForTimeout(3000);
        await this.page.waitForSelector(this.no_access_info_page_image, {timeout: 10000});
        await expect(this.page.locator(this.no_access_info_page_image)).toBeVisible();
        await expect(this.page.locator(this.no_access_info_text_title)).toHaveText('Kamu tidak memiliki akses ke halaman !');
        await expect(this.page.locator(this.no_access_info_text_subtitle)).toHaveText('Hubungi akun yang mengundangmu untuk memberikan akses.');
        await this.page.waitForSelector(this.no_access_info_button_kembali);
        await expect(this.page.locator(this.no_access_info_button_kembali)).toBeVisible();
    }

    async validateNoAccessInfoPagePOS(){
        await this.page.waitForTimeout(3000);
        await this.page.waitForSelector(this.no_access_info_page_image, {timeout: 10000});
        await expect(this.page.locator(this.no_access_info_page_image)).toBeVisible();
        await expect(this.page.locator(this.no_access_info_text_title)).toHaveText('Kamu tidak memiliki akses ke halaman ini!');
        await expect(this.page.locator(this.no_access_info_text_subtitle)).toHaveText('Hubungi akun yang mengundangmu untuk memberikan akses.');
    }

}

module.exports = {NoAccessInfoPage};