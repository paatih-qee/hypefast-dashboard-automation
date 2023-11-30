const { expect } = require("@playwright/test");

class ActivityLogPage {

    constructor(page) {
        this.page = page;
        //breadcrumbs
        this.breadcrumb_akunku = '//*[@data-testid="breadcrumbs" and text()="Akunku"]';
        this.breadcrumb_pengaturan_akun = '//*[@data-testid="breadcrumbs" and text()="Pengaturan Akun"]';
        this.breadcrumb_buat_akun_tambahan = '//*[@data-testid="breadcrumbs" and text()="Log Aktivitas Akun"]';
        // components
        this.log_activity_title = '[data-testid="log-activity__text__title"]';
        this.log_activity_subtitle = '[data-testid="log-activity__text__subtitle"]';    
        // empty state components
        this.log_activity_empty_state_image = '[data-testid="log-activity__image__empty-state"]';
        this.log_activity_empty_state_title = '[data-testid="log-activity__title__empty-state"]';
    }

    async validateLogActivityEmptyState(){
        await expect(this.page.locator(this.log_activity_title)).toHaveText('Log Aktivitas Akun');
        await expect(this.page.locator(this.log_activity_subtitle)).toHaveText('Data aktivitas akun tambahan dalam 30 hari terakhir.');
        await expect(this.page.locator(this.log_activity_empty_state_image)).toBeVisible();
        await expect(this.page.locator(this.log_activity_empty_state_title)).toHaveText('Belum ada data');
    }
}

module.exports = {ActivityLogPage};