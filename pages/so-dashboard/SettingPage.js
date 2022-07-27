const { expect } = require("@playwright/test");

/**
 * url ../setting
 */

class SettingPage {
    constructor(page) {
        this.page = page;
        //locators
        //menu
        this.user_management_menu = '//div[contains(@data-cy,"breadcrumbs")]//p[contains(text(),"User Management")]';
        this.parameter_management_menu = '//div[contains(@data-cy,"breadcrumbs")]//p[contains(text(),"Parameter Management")]';
        this.event_management_menu = '//div[contains(@data-cy,"breadcrumbs")]//p[contains(text(),"Event Management")]';
        this.brand_management_menu = '//div[contains(@data-cy,"breadcrumbs")]//p[contains(text(),"Brand Management")]';
        this.master_category_menu = '//div[contains(@data-cy,"breadcrumbs")]//p[contains(text(),"Master Category")]';
        this.haistar_apikey_menu = '//div[contains(@data-cy,"breadcrumbs")]//p[contains(text(),"Haistar APIKey")]';
        this.channel_menu = '//div[contains(@data-cy,"breadcrumbs")]//p[contains(text(),"Channel")]';
        // filter - select role
        this.select_role_dropdown = '[data-cy="dropdown-Roles"]';
        this.checked_roles_text = '[data-cy="dropdown-Roles"] div.placeholder';
        this.all_roles_checkbox = '[data-cy="dropdown-select-Roles"]:nth-child(1)';
        this.category_head_checkbox = '[data-cy="dropdown-select-Roles"]:nth-child(2)';
        this.brand_acquisition_checkbox = '[data-cy="dropdown-select-Roles"]:nth-child(3)';
        this.sample_checkbox = '[data-cy="dropdown-select-Roles"]:nth-child(4)';
        this.brand_checkbox = '[data-cy="dropdown-select-Roles"]:nth-child(5)';
        this.admin_checkbox = '[data-cy="dropdown-select-Roles"]:nth-child(6)';
        // search box
        this.searchbox_field = '[placeholder="Search Full Name"]';
        // add new entry
        this.add_new_entry_button = 'button:has-text("Add New Entry")';
        // table header
        this.user_table_header = 'th[role="columnheader"]';
        // table row
        this.user_table_row = 'tbody > tr[role="row"]';
        //table action
        this.delete_action_button = 'div > img[src="/static/media/trashBtn.2f124c09.svg"]';
        this.edit_action_button = 'div > img[src="/static/media/edit.a30a6f33.svg"]';
        // table footer
        this.result_count_text = '.sc-ckMVTt.gFmvHE > .sc-bczRLJ.hIsaeZ';
        // add new entry form
        this.add_new_entry_form = 'div.ReactModal__Content.ReactModal__Content--after-open';
        this.form_title_text = 'div.textHeader>p:nth-child(1)';
        this.form_subtitle_text = 'div.textHeader>p:nth-child(2)';
        this.eye_icon = 'img.eye';
        this.submit_button = 'button:has-text("Submit")';
        this.success_add_alert = 'div[role="alert"]:has-text("Successfully adding user data")'
        this.success_delete_alert = 'div[role="alert"]:has-text("Successfully delete user data")'
        // add new entry form - fields
        this.fullname_label = '//div[contains(@class,"container-input")]//p[contains(text(),"Full Name")]';
        this.email_label = '//div[contains(@class,"container-input")]//p[contains(text(),"Email")]';
        this.setpassword_label = '//div[contains(@class,"container-input")]//p[contains(text(),"Set Password")]';
        this.fullname_field = '[placeholder="Full Name"]';
        this.email_field = '[placeholder="Email"]';
        this.setpassword_field = '[placeholder="Set Password"]';
        // add new entry form - set password validation
        this.number_validation_icon = '.validation-item:nth-child(1) > svg';
        this.uppercase_validation_icon = '.validation-item:nth-child(2) > svg';
        this.lowercase_validation_icon = '.validation-item:nth-child(3) > svg';
        this.minlength_validation_icon = '.validation-item:nth-child(4) > svg';
        this.specialcase_validation_icon = '.validation-item:nth-child(5) > svg';
        this.number_validation_text = '.validation-item:nth-child(1) > p';
        this.uppercase_validation_text = '.validation-item:nth-child(2) > p';
        this.lowercase_validation_text = '.validation-item:nth-child(3) > p';
        this.minlength_validation_text = '.validation-item:nth-child(4) > p';
        this.specialcase_validation_text = '.validation-item:nth-child(5) > p';
        // add new entry form - role options
        this.role_label = '//div[contains(@class,"container-input")]//p[contains(text(),"Role")]';
        this.role_dropdown = '[data-cy="dropdown-Role"]';
        this.categoryhead_role_option = '//div[contains(@data-cy,"dropdown-select-Role")]//span[contains(text(),"Category Head")]';
        this.brandacquisition_role_option = '//div[contains(@data-cy,"dropdown-select-Role")]//span[contains(text(),"Brand Acquisition")]';
        this.sample_role_option = '//div[contains(@data-cy,"dropdown-select-Role")]//span[contains(text(),"Sample")]';
        this.brand_role_option = '//div[contains(@data-cy,"dropdown-select-Role")]//span[contains(text(),"Brand") and not(contains(text(),"Acquisition"))]';
        this.admin_role_option = '//div[contains(@data-cy,"dropdown-select-Role")]//span[contains(text(),"Admin")]';
        // add new entry form - category options
        this.category_label = '//div[contains(@class,"container-input")]//p[contains(text(),"Category")]';
        this.category_dropdown = '[data-cy="dropdown-Category"]';
        this.test_category_option = '//div[contains(@data-cy,"dropdown-select-Category")]//span[contains(text(),"Test")]';
        this.fashion_category_option = '//div[contains(@data-cy,"dropdown-select-Category")]//span[contains(text(),"Fashion")]';
        this.healthnbeauty_category_option = '//div[contains(@data-cy,"dropdown-select-Category")]//span[contains(text(),"Health and Beauty")]';
        this.momnkids_category_option = '//div[contains(@data-cy,"dropdown-select-Category")]//span[contains(text(),"Mom and Kids")]';
        this.men_category_option = '//div[contains(@data-cy,"dropdown-select-Category")]//span[contains(text(),"Men")]';
        this.women_category_option = '//div[contains(@data-cy,"dropdown-select-Category")]//span[contains(text(),"Women")]';
        // add new entry form - brand label
        this.brand_label = '//div[contains(@class,"container-input")]//p[contains(text(),"Brand")]';
        this.brand_dropdown='[data-cy="dropdown-Brand"]';
        this.testauto_brand_option = '//div[contains(@data-cy,"dropdown-select-Brand")]//span[contains(text(),"Test Auto Brand")]';
        this.sideline_brand_option = '//div[contains(@data-cy,"dropdown-select-Brand")]//span[contains(text(),"Sideline")]';
        //delete popup
        this.popup_text = '[data-cy="modal-delete"] p';
        this.popup_image = '[data-cy="modal-delete"] div.img-container';
        this.popup_cancel_button = 'button:has-text("Cancel")';
        this.popup_remove_button = 'button:has-text("Remove")';
}

async OpenSettingMenu(menu) {
    switch (menu) {
        case 'User Management':
            await this.page.click(this.user_management_menu);
            await expect(this.page).toHaveURL('https://staging-dashboard.hypefast.id/setting');
            break;
        case 'Parameter Management':
            await this.page.click(this.parameter_management_menu);
            await expect(this.page).toHaveURL('https://staging-dashboard.hypefast.id/setting/parameter');
            break;
        case 'Event Management':
            await this.page.click(this.event_management_menu);
            await expect(this.page).toHaveURL('https://staging-dashboard.hypefast.id/setting/event');
            break;
        case 'Brand Management':
            await this.page.click(this.brand_management_menu);
            await expect(this.page).toHaveURL('https://staging-dashboard.hypefast.id/setting/brand');
            break;
        case 'Master Category':
            await this.page.click(this.master_category_menu);
            await expect(this.page).toHaveURL('https://staging-dashboard.hypefast.id/setting/category');
            break;
        case 'Haistar APIKey':
            await this.page.click(this.haistar_apikey_menu);
            await expect(this.page).toHaveURL('https://staging-dashboard.hypefast.id/setting/haistar');
            break;
        case 'Channel':
            await this.page.click(this.channel_menu);
            await expect(this.page).toHaveURL('https://staging-dashboard.hypefast.id/setting/channel');
    }
}

async SearchUserByName() {
    let headers = ['No', 'Full Name', 'Email Address', 'Role', 'Brand', 'Category', 'Action'];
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
    await expect(this.page.locator(this.result_count_text)).toContainText('Showing 1-1 of 1 results');
    await expect(this.page.locator(this.user_table_row)).toContainText(query, { ignoreCase: true });
}

async AddNewEntryUser(){
    await this.page.click(this.add_new_entry_button);
    // Form validation
    await this.viewAddNewEntryForm();
    await expect(this.page.locator(this.submit_button)).toBeDisabled();
    // Fill form add new entry
    await this.page.click(this.fullname_field);
    await this.page.fill(this.fullname_field,'sotomation admin');
    await expect(this.page.locator(this.submit_button)).toBeDisabled();
    await this.page.click(this.email_field);
    await this.page.fill(this.email_field,'sotomation@example.com');
    await expect(this.page.locator(this.submit_button)).toBeDisabled();
    // Fill form add new entry - set password validation
    await this.setPasswordValidation();
    await expect(this.page.locator(this.submit_button)).toBeDisabled();
    await this.setRoleValidation();
    // submit new entry
    await expect(this.page.locator(this.submit_button)).toBeEnabled();
    await this.page.click(this.submit_button);
    await expect(this.page.locator(this.success_add_alert)).toBeVisible();
    await expect(this.page.locator(this.success_add_alert)).toContainText('Successfully adding user data');
    await this.deleteEntry('sotomation admin');
}

async viewAddNewEntryForm(){
    // form validations
    await this.page.waitForSelector(this.add_new_entry_form);
    await expect(this.page.locator(this.add_new_entry_form)).toBeTruthy();
    await expect(this.page.locator(this.form_title_text)).toContainText('New Entry');
    await expect(this.page.locator(this.form_subtitle_text)).toContainText('Enter new data to the table');
    await expect(this.page.locator(this.fullname_label)).toContainText('Full Name');
    await expect(this.page.locator(this.email_label)).toContainText('Email');
    await expect(this.page.locator(this.setpassword_label)).toContainText('Set Password');
    await expect(this.page.locator(this.role_label)).toContainText('Role');
}

async setPasswordValidation(){
    await this.page.click(this.setpassword_field);
    //number
    await expect(this.page.locator(this.number_validation_icon)).toHaveAttribute('class', /is-invalid/);
    await expect(this.page.locator(this.number_validation_text)).toHaveAttribute('color', '#D4D4D4');
    await this.page.fill(this.setpassword_field,'1');
    await expect(this.page.locator(this.number_validation_icon)).toHaveAttribute('class', /is-valid/);
    await expect(this.page.locator(this.number_validation_text)).toHaveAttribute('color', '#414141');
    await expect(this.page.locator(this.number_validation_text)).toHaveText(/number/);
    //uppercase
    await expect(this.page.locator(this.uppercase_validation_icon)).toHaveAttribute('class', /is-invalid/);
    await expect(this.page.locator(this.uppercase_validation_text)).toHaveAttribute('color', '#D4D4D4');
    await this.page.fill(this.setpassword_field,'1A');
    await expect(this.page.locator(this.uppercase_validation_icon)).toHaveAttribute('class', /is-valid/);
    await expect(this.page.locator(this.uppercase_validation_text)).toHaveAttribute('color', '#414141');
    await expect(this.page.locator(this.uppercase_validation_text)).toHaveText(/uppercase/);
    //lowercase
    await expect(this.page.locator(this.lowercase_validation_icon)).toHaveAttribute('class', /is-invalid/);
    await expect(this.page.locator(this.lowercase_validation_text)).toHaveAttribute('color', '#D4D4D4');
    await this.page.fill(this.setpassword_field,'1Ab');
    await expect(this.page.locator(this.lowercase_validation_icon)).toHaveAttribute('class', /is-valid/);
    await expect(this.page.locator(this.lowercase_validation_text)).toHaveAttribute('color', '#414141');
    await expect(this.page.locator(this.lowercase_validation_text)).toHaveText(/lowercase/);
    //minlength
    await expect(this.page.locator(this.minlength_validation_icon)).toHaveAttribute('class', /is-invalid/);
    await expect(this.page.locator(this.minlength_validation_text)).toHaveAttribute('color', '#D4D4D4');
    await this.page.fill(this.setpassword_field,'1Abcdefg');
    await expect(this.page.locator(this.minlength_validation_icon)).toHaveAttribute('class', /is-valid/);
    await expect(this.page.locator(this.minlength_validation_text)).toHaveAttribute('color', '#414141');
    await expect(this.page.locator(this.minlength_validation_text)).toHaveText(/minlength/);
    //specialcase
    await expect(this.page.locator(this.specialcase_validation_icon)).toHaveAttribute('class', /is-invalid/);
    await expect(this.page.locator(this.specialcase_validation_text)).toHaveAttribute('color', '#D4D4D4');
    await this.page.fill(this.setpassword_field,'1Abcdefg@');
    await expect(this.page.locator(this.specialcase_validation_icon)).toHaveAttribute('class', /is-valid/);
    await expect(this.page.locator(this.specialcase_validation_text)).toHaveAttribute('color', '#414141');
    await expect(this.page.locator(this.specialcase_validation_text)).toHaveText(/specialcase/);
}

async setRoleValidation() {
    //role - with category
    await expect(this.page.locator(this.role_dropdown)).toContainText('Role');
    await this.page.locator(this.role_dropdown).first().click();
    await this.page.click(this.categoryhead_role_option);
    await expect(this.page.locator(this.role_dropdown)).toContainText('Category Head');
    //role category head - select category
    await expect(this.page.locator(this.category_label)).toContainText('Category');
    await this.page.locator(this.category_dropdown).first().click();
    await this.page.click(this.fashion_category_option);
    await expect(this.page.locator(this.category_dropdown)).toContainText('Fashion');
    // change category
    await this.page.locator(this.category_dropdown).first().click();
    await this.page.click(this.test_category_option);
    await expect(this.page.locator(this.category_dropdown)).toContainText('Test');
    //role - brand
    await this.page.locator(this.role_dropdown).first().click();
    await this.page.click(this.brand_role_option);
    await expect(this.page.locator(this.role_dropdown)).toContainText('Brand');
    await expect(this.page.locator(this.brand_label)).toContainText('Brand');
    // role brand - select brand
    await this.page.locator(this.brand_dropdown).first().click();
    await this.page.click(this.sideline_brand_option);
    await expect(this.page.locator(this.brand_dropdown)).toContainText('Sideline');
    // role - sample
    await this.page.locator(this.role_dropdown).first().click();
    await this.page.click(this.sample_role_option);
    await expect(this.page.locator(this.role_dropdown)).toContainText('Sample');
    await expect(this.page.locator(this.brand_dropdown)).toContainText('Sideline');
    // role sample - select brand
    await this.page.locator(this.brand_dropdown).first().click();
    await this.page.click(this.testauto_brand_option);
    await expect(this.page.locator(this.brand_dropdown)).toContainText('Test Auto Brand');
    // role - brand acquisition
    await this.page.locator(this.role_dropdown).first().click();
    await this.page.click(this.brandacquisition_role_option);
    await expect(this.page.locator(this.role_dropdown)).toContainText('Brand Acquisition');
    // role - admin
    await this.page.locator(this.role_dropdown).first().click();
    await this.page.click(this.admin_role_option);
    await expect(this.page.locator(this.role_dropdown)).toContainText('Admin');
}

async deleteEntry(fullname) {
    //search user
    await this.page.click(this.searchbox_field);
    await this.page.fill(this.searchbox_field, fullname);
    await this.page.locator(this.searchbox_field).press('Enter');
    // expect table result
    await this.page.waitForSelector(this.result_count_text);
    await expect(this.page.locator(this.result_count_text)).toContainText('Showing 1-1 of 1 results');
    await expect(this.page.locator(this.user_table_row)).toContainText(fullname, { ignoreCase: true });
    // delete action
    await this.page.click(this.delete_action_button);
    // check popup
    await this.page.waitForSelector(this.popup_text);
    await expect(this.page.locator(this.popup_text)).toContainText('Are you sure you want to remove this data?');
    await expect(this.page.locator(this.popup_image)).toBeVisible();
    await expect(this.page.locator(this.popup_cancel_button)).toBeEnabled();
    await expect(this.page.locator(this.popup_remove_button)).toBeEnabled();
    // remove user
    await this.page.click(this.popup_remove_button);
    await this.page.waitForSelector(this.success_delete_alert);
    await expect(this.page.locator(this.success_delete_alert)).toBeVisible();
    await expect(this.page.locator(this.success_delete_alert)).toContainText('Successfully delete user data');
}
}
module.exports = {SettingPage};
