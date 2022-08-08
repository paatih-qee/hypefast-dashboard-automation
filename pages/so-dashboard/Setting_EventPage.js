const { expect } = require("@playwright/test");

/**
 * url ../setting/event
 */

class Setting_EventPage {

constructor(page) {
    this.page = page;
    //locators
    this.event_title_text = '.sc-hKevzq.bqPxZb > .sc-bczRLJ.heXYX';
    this.event_search_field = '[placeholder="Search"]';
    // table header
    this.event_table_header = 'th[role="columnheader"]';
    // table row
    this.event_table_row = 'tbody > tr[role="row"]';
    this.event_outbond_sync_brand_data_row = 'tbody > tr[role="row"]:nth-child(1)';
    this.event_inbound_sync_data_row = 'tbody > tr[role="row"]:nth-child(2)';
    this.event_inbound_sync_brand_data_row = 'tbody > tr[role="row"]:nth-child(3)';
    this.event_stock_replicate_data_row = 'tbody > tr[role="row"]:nth-child(4)';
    this.event_product_sync_data_row = 'tbody > tr[role="row"]:nth-child(5)';
    this.event_sales_order_sync_data_row = 'tbody > tr[role="row"]:nth-child(6)';
    this.event_outbond_tracked_history_sync_data_row = 'tbody > tr[role="row"]:nth-child(7)';
    this.event_test_queues_row = 'tbody > tr[role="row"]:nth-child(8)';
    this.event_outbond_sync_data_row = 'tbody > tr[role="row"]:nth-child(9)';
    this.event_sales_order_tiktok_row = 'tbody > tr[role="row"]:nth-child(10)';
    // actions
    this.event_action_edit_button = '.sc-erPKsr.hxlIla >img';
    // edit form
    this.popup_edit_event_form = '.sc-zsjhC.bjwqiu';
    this.popup_edit_event_title = '.textHeader > .sc-bczRLJ.blteka';
    this.popup_edit_event_subtitle = '.textHeader > .sc-bczRLJ.iFIXqB';
    this.popup_edit_event_name_field = '[placeholder="Event Name"]';
    this.popup_edit_event_url_field = '[placeholder="Url"]';
    this.popup_edit_event_desc_field = '[placeholder="Description"]';
    this.popup_edit_event_submit_button = 'button:has-text("Submit")';
    // alert
    this.success_edit_alert = 'div[role="alert"]:has-text("Successfully edit event data")'
}

async viewEvent(){
    let headers = ['Event Name', 'Url', 'Description', 'Action'];
    // expect table headers
    await this.page.waitForSelector(this.event_table_header);
    await expect(this.page.locator(this.event_table_header)).toContainText(headers);
    await this.verifyEventType();
}

async editEventEntry(){
    // view event management page
    await this.viewEvent();
    // search test event
    await this.searchEvent('Test Queuesss');
    // edit events action
    await this.page.click(this.event_action_edit_button);
    // assert popup edit event
    await expect(this.page.locator(this.popup_edit_event_form)).toBeVisible();
    await expect(this.page.locator(this.popup_edit_event_title)).toContainText('Edit Entry');
    await expect(this.page.locator(this.popup_edit_event_subtitle)).toContainText('Edit data from the table');
    await expect(this.page.locator(this.popup_edit_event_desc_field)).toHaveAttribute('value', 'Test Queuesss');
    // edit to new entry
    await this.page.click(this.popup_edit_event_name_field);
    await this.page.fill(this.popup_edit_event_name_field, 'hypefast_q_test');
    await this.page.click(this.popup_edit_event_url_field);
    await this.page.fill(this.popup_edit_event_url_field, 'http://xyz.com');
    await this.page.click(this.popup_edit_event_desc_field);
    await this.page.fill(this.popup_edit_event_desc_field, 'Test Queue');
    await expect(this.page.locator(this.popup_edit_event_submit_button)).toBeEnabled();
    await this.page.click(this.popup_edit_event_submit_button);
    await expect(this.page.locator(this.success_edit_alert)).toBeVisible();
    await expect(this.page.locator(this.success_edit_alert)).toContainText('Successfully edit event data');
    // search new entry data
    await this.searchEvent('Test Queue');
    // edit new events action
    await this.page.click(this.event_action_edit_button);
    // assert popup edit event
    await expect(this.page.locator(this.popup_edit_event_form)).toBeVisible();
    await expect(this.page.locator(this.popup_edit_event_title)).toContainText('Edit Entry');
    await expect(this.page.locator(this.popup_edit_event_subtitle)).toContainText('Edit data from the table');
    await expect(this.page.locator(this.popup_edit_event_desc_field)).toHaveAttribute('value', 'Test Queue');
    // edit to old entry
    await this.page.click(this.popup_edit_event_name_field);
    await this.page.fill(this.popup_edit_event_name_field, 'hypefast_q_test_queues');
    await this.page.click(this.popup_edit_event_url_field);
    await this.page.fill(this.popup_edit_event_url_field, 'http://abc.com');
    await this.page.click(this.popup_edit_event_desc_field);
    await this.page.fill(this.popup_edit_event_desc_field, 'Test Queuesss');
    await expect(this.page.locator(this.popup_edit_event_submit_button)).toBeEnabled();
    await this.page.click(this.popup_edit_event_submit_button);
    await expect(this.page.locator(this.success_edit_alert)).toBeVisible();
    await expect(this.page.locator(this.success_edit_alert)).toContainText('Successfully edit event data');
    await this.searchEvent('Test Queuesss');
}

async searchEvent(query){
    let headers = ['Event Name', 'Url', 'Description', 'Action'];
    // enter search query
    await this.page.click(this.event_search_field);
    await this.page.fill(this.event_search_field, query);
    await this.page.locator(this.event_search_field).press('Enter');
    // expect query
    await expect(this.page.locator(this.event_search_field)).toHaveValue(query);
    // expect table headers
    await this.page.waitForSelector(this.event_table_header);
    await expect(this.page.locator(this.event_table_header)).toContainText(headers);
    // expect table results
    await expect (this.page.locator(this.event_table_row)).toContainText(query);
}

async verifyEventType(){
    await expect (this.page.locator(this.event_outbond_sync_brand_data_row)).toContainText(['hypefast_q_warehouse_outbound_detail_brand', 'http://abc.com', 'Outbound Sync Brand Data']);
    await expect (this.page.locator(this.event_inbound_sync_data_row)).toContainText(['hypefast_q_inbound_order', 'http://abc.com', 'Inbound Sync Data']);
    await expect (this.page.locator(this.event_inbound_sync_brand_data_row)).toContainText(['hypefast_q_warehouse_inbound_detail_brand_category', 'http://abc.com', 'Inbound Sync Brand Data']);
    await expect (this.page.locator(this.event_stock_replicate_data_row)).toContainText(['hypefast_q_stock_inventory2https://xyz.comStock Replicate Data']);
    await expect (this.page.locator(this.event_product_sync_data_row)).toContainText(['hypefast_q_product_master', 'http://abc.com', 'Product Sync Data']);
    await expect (this.page.locator(this.event_sales_order_sync_data_row)).toContainText(['hypefast_q_sales_order', 'http://abc.com', 'Sales Order Sync Data']);
    await expect (this.page.locator(this.event_outbond_tracked_history_sync_data_row)).toContainText(['hypefast_q_warehouse_outbound_tracked_history', 'http://abc.com', 'Outbound Tracked History Sync Data']);
    await expect (this.page.locator(this.event_test_queues_row)).toContainText(['hypefast_q_test_queues', 'http://abc.com', 'Test Queuesss']);
    await expect (this.page.locator(this.event_outbond_sync_data_row)).toContainText(['hypefast_q_outbound_order', 'http://abc.com', 'Outbound Sync Data']);
    await expect (this.page.locator(this.event_sales_order_tiktok_row)).toContainText(['hypefast_q_sales_order_tiktoks', 'http://abc.com', 'Sales Order Tiktok']);
   }
}
module.exports = {Setting_EventPage};
