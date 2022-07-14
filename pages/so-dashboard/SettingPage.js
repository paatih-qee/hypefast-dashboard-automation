const { expect } = require("@playwright/test");

/**
 * url ../setting
 */

class SettingPage {

constructor(page) {
    this.page = page;
    //locators
    this.select_role_dropdown = '[data-cy="dropdown-Roles"]';
    this.checked_roles_text = '[data-cy="dropdown-Roles"] div.placeholder'
    this.all_roles_checkbox = '[data-cy="dropdown-select-Roles"]:nth-child(1)'
    this.category_head_checkbox = '[data-cy="dropdown-select-Roles"]:nth-child(2)'
    this.brand_acquisition_checkbox = '[data-cy="dropdown-select-Roles"]:nth-child(3)'
    this.sample_checkbox = '[data-cy="dropdown-select-Roles"]:nth-child(4)'
    this.brand_checkbox = '[data-cy="dropdown-select-Roles"]:nth-child(5)'
    this.admin_checkbox = '[data-cy="dropdown-select-Roles"]:nth-child(6)'
    this.searchbox_field = '[placeholder="Search Full Name"]';
    this.add_new_entry_button = 'button:has-text("Add New Entry")';
    this.user_table_header = 'th[role="columnheader"]';
    this.user_table_row = 'tbody > tr[role="row"]';
    this.result_count_text = '.sc-fbPSWO.ifxikM > .sc-bczRLJ.hIsaeZ';
}

async SearchUserByName() {
    let headers = ['No', 'Full Name', 'Email Address', 'Role', 'Brand', 'Category', 'Action']

    // search full name with one result
    let query = 'automation brand'
    await this.page.click(this.searchbox_field);
    await this.page.fill(this.searchbox_field, query);
    await this.page.locator(this.searchbox_field).press('Enter');
    // expect query
    await expect(this.page.locator(this.searchbox_field)).toHaveValue(query);
    // expect table headers
    await this.page.waitForSelector(this.user_table_header);
    await expect(this.page.locator(this.user_table_header)).toContainText(headers);
    // expect table results
    await this.page.waitForSelector(this.result_count_text);
    await expect (this.page.locator(this.result_count_text)).toContainText('Showing 1-1 of 1 results');     
    await expect (this.page.locator(this.user_table_row)).toContainText(query, { ignoreCase: true });

    // search full name with more than one result
    query = 'automation'
    await this.page.click(this.searchbox_field);
    await this.page.fill(this.searchbox_field, query);
    await this.page.locator(this.searchbox_field).press('Enter');
    // expect query
    await expect(this.page.locator(this.searchbox_field)).toHaveValue(query);
    // expect table headers
    await this.page.waitForSelector(this.user_table_header);
    await expect(this.page.locator(this.user_table_header)).toContainText(headers);
    // expect table results
    await this.page.click(this.user_table_row);
    await expect (this.page.locator(this.user_table_row)).toContainText([query, query], { ignoreCase: true });
}

async FilterUserByRole() {
    let headers = ['No', 'Full Name', 'Email Address', 'Role', 'Brand', 'Category', 'Action']

    //filter with Admin roles 
    await this.page.locator(this.select_role_dropdown).first().click();
    await this.page.click(this.admin_checkbox);
    await expect(this.page.locator(this.checked_roles_text)).toContainText('Admin');
    //expect result
    await this.page.waitForSelector(this.user_table_header);
    await expect(this.page.locator(this.user_table_header)).toContainText(headers);
    await expect (this.page.locator(this.user_table_row)).toContainText(['Admin'], { ignoreCase: true });

    //filter with Admin and Brand roles
    await this.page.click(this.brand_checkbox);
    await expect(this.page.locator(this.checked_roles_text)).toContainText('Admin, Brand');
    await expect (this.page.locator(this.user_table_row)).toContainText(['Admin','Brand'], { ignoreCase: true });
    //uncheck checkbox
    await this.page.click(this.admin_checkbox);
    await this.page.click(this.brand_checkbox);
    await expect(this.page.locator(this.checked_roles_text)).toContainText('Select Roles');

    // filter with Category Head, Brand Acquisition and Sample roles
    await this.page.click(this.category_head_checkbox);
    await this.page.click(this.brand_acquisition_checkbox);
    await this.page.click(this.sample_checkbox);
    await expect(this.page.locator(this.checked_roles_text)).toContainText('Category Head, Brand Acquisition, Sample');
    await expect (this.page.locator(this.user_table_row)).toContainText(['Category Head','Brand Acquisition','Sample'], { ignoreCase: true });

    //filter with all roles
    await this.page.click(this.all_roles_checkbox);
    await expect(this.page.locator(this.checked_roles_text)).toContainText('Category Head, Brand Acquisition, Sample, Brand, Admin');
    await expect (this.page.locator(this.user_table_row)).toContainText(['Category Head'||'Brand Acquisition'||'Sample'||'Admin'||'Brand'], { ignoreCase: true });
    //uncheck checkbox
    await this.page.click(this.all_roles_checkbox);
    await expect(this.page.locator(this.checked_roles_text)).toContainText('Select Roles');
}

async SearchAndFilterUser(){
    let query = 'Qa Sample';
    let headers = ['No', 'Full Name', 'Email Address', 'Role', 'Brand', 'Category', 'Action']

    //filter with Sample roles 
    await this.page.locator(this.select_role_dropdown).first().click();
    await this.page.click(this.sample_checkbox);
    await expect(this.page.locator(this.checked_roles_text)).toContainText('Sample');
    //search with query   
    await this.page.click(this.searchbox_field);
    await this.page.fill(this.searchbox_field, query);
    await this.page.locator(this.searchbox_field).press('Enter');
    // expect query
    await expect(this.page.locator(this.searchbox_field)).toHaveValue(query);
    // expect table headers
    await this.page.waitForSelector(this.user_table_header);
    await expect(this.page.locator(this.user_table_header)).toContainText(headers);
    // expect table results
    await this.page.waitForSelector(this.result_count_text);
    await expect (this.page.locator(this.result_count_text)).toContainText('Showing 1-1 of 1 results');     
    await expect (this.page.locator(this.user_table_row)).toContainText(query, { ignoreCase: true });
}
}
module.exports = {SettingPage};
