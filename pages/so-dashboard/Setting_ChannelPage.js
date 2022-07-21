const { expect } = require("@playwright/test");

/**
 * url ../setting/channel
 */

class Setting_ChannelPage {

constructor(page){
    this.page = page;
    //locators
    this.title_text = '.sc-cmYsgE';
    // table header
    this.channel_table_header = 'th[role="columnheader"]';
    // table row
    this.channel_table_row = 'tbody > tr[role="row"]';
    this.channel_blibli_row = 'tbody > tr[role="row"]:nth-child(1)';
    this.channel_bukalapak_row = 'tbody > tr[role="row"]:nth-child(2)';
    this.channel_jubeliopos_row = 'tbody > tr[role="row"]:nth-child(3)';
    this.channel_lazada_row = 'tbody > tr[role="row"]:nth-child(4)';
    this.channel_shopee_row = 'tbody > tr[role="row"]:nth-child(5)';
    this.channel_shopify_row = 'tbody > tr[role="row"]:nth-child(6)';
    this.channel_socialmedia_row = 'tbody > tr[role="row"]:nth-child(7)';
    this.channel_tiktokoms_row = 'tbody > tr[role="row"]:nth-child(8)';
    this.channel_tokopedia_row = 'tbody > tr[role="row"]:nth-child(9)';
    this.channel_webstore_row = 'tbody > tr[role="row"]:nth-child(10)';
    this.channel_zalora_row = 'tbody > tr[role="row"]:nth-child(11)';
    this.channel_edit_bukalapak_action_button = 'tbody > tr[role="row"]:nth-child(2) img[src="/static/media/edit.a30a6f33.svg"]';
    // form edit
    this.popup_edit_channel_form ='.sc-iyOMks.klYINQ';
    this.popup_edit_channel_title = '.sc-bczRLJ.blteka';
    this.popup_edit_channel_subtitle = '.sc-bczRLJ.iFIXqB';
    this.popup_edit_channel_name_field = '[placeholder="Channel"]';
    // dropdown type
    this.popup_edit_channel_type_dropdown = '[data-cy="dropdown-Type"]';
    this.popup_edit_channel_online_type_option = '//div[contains(@data-cy,"dropdown-select-Type")]//span[contains(text(),"Online")]';
    this.popup_edit_channel_offline_type_option = '//div[contains(@data-cy,"dropdown-select-Type")]//span[contains(text(),"Offline")]';
    this.popup_edit_channel_submit_button = 'button:has-text("Submit")';
}

async viewChannel(){
    let headers = ['Channel', 'Type', 'Action'];
    // expect table headers
    await this.page.waitForSelector(this.channel_table_header);
    await expect(this.page.locator(this.channel_table_header)).toContainText(headers);
    await this.verifyChannelType();
}

async EditChannelType(){
    let headers = ['Channel', 'Type', 'Action'];
    await this.page.waitForSelector(this.channel_table_header);
    await expect(this.page.locator(this.channel_table_header)).toContainText(headers);
    await this.page.click(this.channel_edit_bukalapak_action_button);
    //popup edit channel
    await expect(this.page.locator(this.popup_edit_channel_form)).toBeVisible();
    await expect(this.page.locator(this.popup_edit_channel_title)).toContainText('Edit Entry');
    await expect(this.page.locator(this.popup_edit_channel_subtitle)).toContainText('Edit data from the table');
    await expect(this.page.locator(this.popup_edit_channel_name_field)).toHaveAttribute('value', /BUKALAPAK/);
    // change type
    await this.page.locator(this.popup_edit_channel_type_dropdown).first().click();
    await this.page.waitForSelector(this.popup_edit_channel_offline_type_option);
    await this.EditOptionChannelType('Offline');
    await expect(this.page.locator(this.popup_edit_channel_type_dropdown)).toContainText('Offline');
    await this.page.click(this.popup_edit_channel_submit_button);
    //change to initial type
    await this.page.waitForSelector(this.channel_table_header);
    await expect(this.page.locator(this.channel_table_header)).toContainText(headers);
    await this.page.click(this.channel_edit_bukalapak_action_button);
    await this.page.locator(this.popup_edit_channel_type_dropdown).first().click();
    await this.page.waitForSelector(this.popup_edit_channel_offline_type_option);
    await this.page.waitForSelector(this.popup_edit_channel_online_type_option);
    await this.EditOptionChannelType('Online');
    await expect(this.page.locator(this.popup_edit_channel_type_dropdown)).toContainText('Online');
    await this.page.click(this.popup_edit_channel_submit_button);
}

async EditOptionChannelType(type){
    if (type == 'Offline') {
        await this.page.click(this.popup_edit_channel_offline_type_option);
    } else if (type == 'Online') {
        await this.page.click(this.popup_edit_channel_online_type_option);
    } else {
        console.log('undefined options')
    }
}

async verifyChannelType(){
    await expect (this.page.locator(this.channel_blibli_row)).toContainText(['Blibli', 'Online'], { ignoreCase: true });
    await expect (this.page.locator(this.channel_bukalapak_row)).toContainText(['Bukalapak', /Online|Offline/], { ignoreCase: true });
    await expect (this.page.locator(this.channel_jubeliopos_row)).toContainText(['Jubelio-Pos', 'Offline'], { ignoreCase: true });
    await expect (this.page.locator(this.channel_lazada_row)).toContainText(['Lazada', 'Online'], { ignoreCase: true });
    await expect (this.page.locator(this.channel_shopee_row)).toContainText(['Shopee', 'Online'], { ignoreCase: true });
    await expect (this.page.locator(this.channel_shopify_row)).toContainText(['Shopify', 'Online'], { ignoreCase: true });
    await expect (this.page.locator(this.channel_socialmedia_row)).toContainText(['SOCIAL_MEDIA', 'Online'], { ignoreCase: true });
    await expect (this.page.locator(this.channel_tiktokoms_row)).toContainText(['TIKTOK-OMS', 'Online'], { ignoreCase: true });
    await expect (this.page.locator(this.channel_tokopedia_row)).toContainText(['Tokopedia', 'Online'], { ignoreCase: true });
    await expect (this.page.locator(this.channel_webstore_row)).toContainText(['Webstore', 'Online'], { ignoreCase: true });
    await expect (this.page.locator(this.channel_zalora_row)).toContainText(['Zalora', 'Online'], { ignoreCase: true });
}
}
module.exports = {Setting_ChannelPage};
