const { expect } = require("@playwright/test");

/**
 * url ../setting/category
 */

class Setting_CategoryPage {

constructor(page) {
    this.page = page;
    //locators
    this.category_title_text = '.sc-hQXzsD.fuZlyk > .sc-bczRLJ.heXYX';
    this.add_new_entry_button = 'button:has-text("Add New Entry")';
    // table header
    this.category_table_header = 'th[role="columnheader"]';
    // table row
    this.category_table_row = 'tbody > tr[role="row"]';
    this.category_test_row = 'tbody > tr[role="row"]:nth-child(1)';
    this.category_test_action_edit_icon = 'tbody > tr[role="row"]:nth-child(1) img[src="/static/media/edit.a30a6f33.svg"]';
    this.category_test_action_delete_icon = 'tbody > tr[role="row"]:nth-child(1) img[src="/static/media/trashBtn.2f124c09.svg"]'
    this.category_fashion_row = 'tbody > tr[role="row"]:nth-child(2)';
    this.category_healthandbeauty_row = 'tbody > tr[role="row"]:nth-child(3)';
    this.category_momandkids_row = 'tbody > tr[role="row"]:nth-child(4)';
    this.category_men_row = 'tbody > tr[role="row"]:nth-child(5)';
    this.category_women_row = 'tbody > tr[role="row"]:nth-child(6)';
    // add new entry form
    this.popup_category_form = 'div.ReactModal__Content.ReactModal__Content--after-open';
    this.popup_category_title_text = '.textHeader > .sc-bczRLJ.blteka';
    this.popup_category_subtitle_text = '.textHeader > .sc-bczRLJ.iFIXqB';
    this.popup_category_name_label = '//div[contains(@class,"container-input")]//p[contains(text(),"Category Name")]';
    this.popup_category_name_field = '[placeholder="Category Name"]';
    this.popup_category_status_label = '//div[contains(@class,"container-input")]//p[contains(text(),"Status Category")]';
    this.popup_category_status_dropdown = '[data-cy="dropdown-Status Category"]';
    this.popup_category_status_dropdown_text = '[data-cy="dropdown-Status Category"] div.placeholder > span.text';
    this.popup_category_status_active_option = '//div[contains(@data-cy,"dropdown-select-Status Category")]//span[contains(text(),"Active") and not(contains(text(),"Non"))]';
    this.popup_category_status_non_active_option = '//div[contains(@data-cy,"dropdown-select-Status Category")]//span[contains(text(),"Non-Active")]';
    this.popup_category_submit_button = 'button:has-text("Submit")';
    // alert
    this.success_edit_alert = 'div[role="alert"]:has-text("Successfully edit category data")'
    this.success_add_alert = 'div[role="alert"]:has-text("Successfully add category data")'
    this.success_delete_alert = 'div[role="alert"]:has-text("Successfully delete category")'
    //delete popup
    this.popup_delete_text = '[data-cy="modal-delete"] p';
    this.popup_delete_image = '[data-cy="modal-delete"] div.img-container';
    this.popup_delete_cancel_button = 'button:has-text("Cancel")';
    this.popup_delete_remove_button = 'button:has-text("Remove")';
}

async viewMasterCategory(){
    let headers = ['Category Name', 'Status', 'Action'];
    await expect(this.page.locator(this.category_title_text)).toContainText("Master Category");
    // expect table headers
    await this.page.waitForSelector(this.category_table_header);
    await expect(this.page.locator(this.category_table_header)).toContainText(headers);
    await this.verifyMasterCategory();
}

async addNewCategory(){
    await this.page.click(this.add_new_entry_button);
    // validate form
    await expect(this.page.locator(this.popup_category_form)).toBeVisible();
    await expect(this.page.locator(this.popup_category_title_text)).toContainText("New Entry");
    await expect(this.page.locator(this.popup_category_subtitle_text)).toContainText("Enter new data to the table");
    await expect(this.page.locator(this.popup_category_name_label)).toContainText("Category Name");
    await expect(this.page.locator(this.popup_category_status_label)).toContainText("Status Category");
    await expect(this.page.locator(this.popup_category_submit_button)).toBeDisabled();
    // input data entry
    await this.page.click(this.popup_category_name_field);
    await this.page.fill(this.popup_category_name_field, "Test Auto");
    await this.page.locator(this.popup_category_status_dropdown).first().click();
    await this.page.click(this.popup_category_status_active_option);
    await expect(this.page.locator(this.popup_category_status_dropdown_text)).toContainText('Active');
    await expect(this.page.locator(this.popup_category_submit_button)).toBeEnabled();
    await this.page.click(this.popup_category_submit_button);
    await expect(this.page.locator(this.success_add_alert)).toBeVisible();
    await expect(this.page.locator(this.success_add_alert)).toContainText('Successfully add category data');
    await this.page.waitForSelector(this.success_add_alert, 'detached');
}

async editCategory(){
    await this.page.click(this.category_test_action_edit_icon);
    // validate form
    await expect(this.page.locator(this.popup_category_form)).toBeVisible();
    await expect(this.page.locator(this.popup_category_title_text)).toContainText("Edit Entry");
    await expect(this.page.locator(this.popup_category_subtitle_text)).toContainText("Edit data from the table");
    await expect(this.page.locator(this.popup_category_name_label)).toContainText("Category Name");
    await expect(this.page.locator(this.popup_category_status_label)).toContainText("Status Category");
    await expect(this.page.locator(this.popup_category_name_field)).toHaveAttribute('value', 'Test Auto');
    await expect(this.page.locator(this.popup_category_status_dropdown_text)).toContainText('Active');
    await expect(this.page.locator(this.popup_category_submit_button)).toBeDisabled();
    // edit data entry
    await this.page.click(this.popup_category_name_field);
    await this.page.fill(this.popup_category_name_field, "Test Auto Edited");
    await this.page.locator(this.popup_category_status_dropdown).first().click();
    await this.page.click(this.popup_category_status_non_active_option);
    await expect(this.page.locator(this.popup_category_status_dropdown_text)).toContainText('Non-Active');
    await expect(this.page.locator(this.popup_category_submit_button)).toBeEnabled();
    await this.page.click(this.popup_category_submit_button);
    await expect(this.page.locator(this.success_edit_alert)).toBeVisible();
    await expect(this.page.locator(this.success_edit_alert)).toContainText('Successfully edit category data');
    await this.page.waitForSelector(this.success_edit_alert, 'detached');
}

async deleteCategory(){
    // validate table
    let headers = ['Category Name', 'Status', 'Action'];
    await expect(this.page.locator(this.category_title_text)).toContainText("Master Category");
    // expect table headers
    await this.page.waitForSelector(this.category_table_header);
    await expect(this.page.locator(this.category_table_header)).toContainText(headers);
    // validate first data
    await expect (this.page.locator(this.category_test_row)).toContainText(['Test Auto Edited', /Non-Active/]);
    await this.page.click(this.category_test_action_delete_icon);
    // cancel delete
    await this.page.click(this.popup_delete_cancel_button);
    // delete again
    await this.page.click(this.category_test_action_delete_icon);
    // check popup
    await this.page.waitForSelector(this.popup_delete_text);
    await expect(this.page.locator(this.popup_delete_text)).toContainText('Are you sure want to delete this Category ?');
    await expect(this.page.locator(this.popup_delete_image)).toBeVisible();
    await expect(this.page.locator(this.popup_delete_cancel_button)).toBeEnabled();
    await expect(this.page.locator(this.popup_delete_remove_button)).toBeEnabled();
    // remove user
    await this.page.click(this.popup_delete_remove_button);
    await this.page.waitForSelector(this.success_delete_alert);
    await expect(this.page.locator(this.success_delete_alert)).toBeVisible();
    await expect(this.page.locator(this.success_delete_alert)).toContainText('Successfully delete category');
    await this.verifyMasterCategory();
}

async verifyMasterCategory(){
    await expect (this.page.locator(this.category_test_row)).toContainText(['Test', /Active|Non-Active/]);
    await expect (this.page.locator(this.category_fashion_row)).toContainText(['Fashion', 'Active']);
    await expect (this.page.locator(this.category_healthandbeauty_row)).toContainText(['Health and Beauty', 'Active']);
    await expect (this.page.locator(this.category_momandkids_row)).toContainText(['Mom and Kids', 'Active']);
    await expect (this.page.locator(this.category_men_row)).toContainText(['Men', 'Active']);
    await expect (this.page.locator(this.category_women_row)).toContainText(['Women', 'Active']);
}
}
module.exports = {Setting_CategoryPage};
