const { expect } = require("@playwright/test");

class SoDashboardLoginPage {

constructor(page) {
    this.page = page;
    this.url = process.env.SALES_OPS_DASHBOARD_STAGING_URL;

    //locators
    this.email_field = '//html/body/div[1]/div[2]/div[2]/div[1]/div/input';
    this.password_field = '//html/body/div[1]/div[2]/div[2]/div[2]/div/input';
    this.login_button = '//html/body/div[1]/div[2]/div[2]/div[4]/div[1]/button';
    this.profile_name = '//html/body/div/div[2]/div[1]/div[2]/div/div/div[2]/div/p'
    this.setting_menu = '//html/body/div/div[2]/div[2]/div[1]/div/div[1]/div/div[8]/div/div/a/div/p'

    // error
    this.error_blank_email = '//html/body/div[1]/div[2]/div[2]/div[1]/p[2]'
    this.error_blank_password = '//html/body/div[1]/div[2]/div[2]/div[2]/p[2]'
    this.error_invalid_email_or_password = '//html/body/div[1]/div[2]/div[2]/div[2]/p[2]'
    this.error_invalid_email_format = '//html/body/div[1]/div[2]/div[2]/div[1]/p[2]'
}

async LoginSuperAdminSuccesSoDashboard() {
    await this.page.goto(this.url);
    await this.page.fill(this.email_field, process.env.SALES_OPS_DASHBOARD_SUPER_ADMIN_EMAIL );
    await this.page.fill(this.password_field, process.env.SALES_OPS_DASHBOARD_SUPER_ADMIN_PASSWORD );
    await this.page.click(this.login_button);
    await expect(this.page.locator(this.profile_name)).toHaveText(process.env.SALES_OPS_DASHBOARD_SUPER_ADMIN_PROFILE_NAME);
    await expect(this.page.locator(this.setting_menu)).toBeVisible();
}

async LoginBrandAdminSuccesSoDashboard() {
    await this.page.goto(this.url);
    await this.page.fill(this.email_field, process.env.SALES_OPS_DASHBOARD_BRAND_ADMIN_EMAIL );
    await this.page.fill(this.password_field, process.env.SALES_OPS_DASHBOARD_BRAND_ADMIN_PASSWORD );
    await this.page.click(this.login_button);
    await expect(this.page.locator(this.profile_name)).toHaveText(process.env.SALES_OPS_DASHBOARD_BRAND_ADMIN_PROFILE_NAME);
    await expect(this.page.locator(this.setting_menu)).not.toBeVisible();
}

async verifyErrorLoginPage() {
    await this.page.goto(this.url);

    // fill blank email and password
    await this.page.click(this.login_button);
    await expect(this.page.locator(this.error_blank_email)).toHaveText('Please fill the email');

    // fill blank password
    await this.page.fill(this.email_field, process.env.SALES_OPS_DASHBOARD_BRAND_ADMIN_EMAIL );
    await this.page.click(this.login_button);
    await expect(this.page.locator(this.error_blank_password)).toHaveText('Please fill the password');

    // Input invalid email and valid password
    await this.page.fill(this.email_field, process.env.SALES_OPS_DASHBOARD_INVALID_EMAIL );
    await this.page.fill(this.password_field, process.env.SALES_OPS_DASHBOARD_SUPER_ADMIN_PASSWORD );
    await this.page.click(this.login_button);
    await expect(this.page.locator(this.error_invalid_email_or_password)).toHaveText('Invalid email/password');

    // Input invalid email format and valid password
    await this.page.fill(this.email_field, process.env.SALES_OPS_DASHBOARD_INVALID_EMAIL_FORMAT );
    await this.page.fill(this.password_field, process.env.SALES_OPS_DASHBOARD_SUPER_ADMIN_PASSWORD );
    await this.page.click(this.login_button);
    await expect(this.page.locator(this.error_invalid_email_format)).toHaveText('Please use the proper email address');
}
}

module.exports = {SoDashboardLoginPage};
