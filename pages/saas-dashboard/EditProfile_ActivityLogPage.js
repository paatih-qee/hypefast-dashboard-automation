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
        this.log_activity_text_counter = '[data-testid="subaccount-activity-logs__text__counter-text"]';
        this.log_activity_name_value = '[data-testid="subaccount-activity-logs__text__name"]';
        this.log_activity_email_value = '[data-testid="subaccount-activity-logs__text__email"]';
        this.log_activity_activity_time = '[data-testid="subaccount-activity-logs__text__last-login-value"]';
        this.log_activity_activity_name = '[data-testid="subaccount-activity-logs__text__activity-name"]';
        this.log_activity_pagination_dropdown = '[data-testid="__dropdown__data-per-page-filter"]';
        this.log_activity_dropdown_name_filter = '[data-testid="subaccount-activity-logs__dropdown__name-filter"]';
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

    async validateLogActivityPage(){
        await expect(this.page.locator(this.log_activity_title)).toHaveText('Log Aktivitas Akun');
        await expect(this.page.locator(this.log_activity_subtitle)).toHaveText('Data aktivitas akun tambahan dalam 30 hari terakhir.');
        //miss test id
        //await expect(this.page.locator(this.log_activity_text_counter)).toContainText('Aktivitas yang ditemukan:');
        await expect(this.page.locator(this.log_activity_name_value).first()).toBeVisible();
        await expect(this.page.locator(this.log_activity_email_value).first()).toBeVisible();
        await expect(this.page.locator(this.log_activity_activity_time).first()).toBeVisible();
        //miss test id
        //await expect(this.page.locator(this.log_activity_activity_name).first()).toBeVisible();
    }
}

module.exports = {ActivityLogPage};