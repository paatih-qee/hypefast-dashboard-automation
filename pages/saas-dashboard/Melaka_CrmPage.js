const { expect } = require("@playwright/test");
const { HomePage } = require("./HomePage");

class MelakaCrmPage {
constructor(page){
    this.page = page;
    this.env = process.env.ENV;
    this.home = new HomePage(this.page);
    this.shopee_chat_icon = '[data-testid="menu__shopee"]';
    this.tokopedia_chat_icon = '[data-testid="menu__tokopedia"]';
    this.empty_chat_room = '[data-testid="chat-room__text__no-chat"]';
    this.no_connection_chat = '[data-testid="chat-room__text__no-chat"]';
    this.no_connection__title = '[data-testid="chat-no-connection_text_title"]';
    this.no_connection_description = '[data-testid="chat-add-connection_text_title"]';
    this.koneksikan_sekarang_button = '[data-testid="chat-add-connection__button__add"]';
    this.chat_list_name = '[data-testid="chat-room__text__customer-name"]';
    this.chat_list_message_preview = '[data-testid="chat-room__text__message"]';
    this.chat_list_shop_name = '[data-testid="chat-room__text__shop-name"]';
    this.chat_list_content_preview = '[data-testid="chat-room__product__message"]';
    // chat channel list
    this.semua_channel = '[data-testid="chat-room-channel__text__semua-channel"]';
    this.chat_channel = '[data-testid="chat-room-channel__text__channel-';
    // this.shopee_shop_channel_tab ='[data-testid="melaka-add-product__tab__shopee-';
    //search
    this.search_icon = '[data-testid="chat-room__text-field__search-icon"]';
    this.search_field = '[data-testid="chat-room__text-field__search"]';  
    //chat room
    this.chat_room_view = '[data-testid="chat-room__scroll-container"]';
    this.chat_room_sender_name = '[data-testid="chat-room__text__sender-name"]';
    this.chat_room_shop_channel = '[data-testid="chat-room__text__shop-name"]';
    this.chat_room_chat_box = '[data-testid="chat-room__text-field__chat-box"]';
    this.chat_room_setting_icon = '[data-testid="chat-room__icon__setting"]';
    this.chat_room_quick_msg_template = '[data-testid="chat-room__button__quick-reply+index"]';
    this.chat_room_image_attach = '[data-testid="crm-chat__add-image"]';
    this.chat_room_character_counter = '[data-testid="crm-chat__text__character-counter]';
    this.chat_attached_product_name = '[data-testid="crm-chat-attached__text__product-name]';
    this.chat_attached_product_price = '[data-testid="crm-chat-attached__text__product-price]';
    // order tab
    this.order_tab = '[data-testid="chat-room__tab__order"]';
    this.order_tab_status = '[data-testid="order-list__order-status__label"]';
    this.order_tab_order_number = '[data-testid="order-list__text__order-number"]';
    this.order_tab_kirim_ke_chat = '[data-testid="order-list__button__send-to-chat"]';
    this.order_tab_product_name = '[data-testid="order-list__text__product-name"]';
    this.order_tab_product_other = '[data-testid="order-list__text__remaining-product"]';
    this.empty_order = '[data-testid="order-list-chat__text__empty-order"]';
    this.order_tab_no_connection_label = '[data-testid="order-list-chat__text__no-shop-connection"]';
    this.order_tab_no_connection_redirection = '[data-testid="order-list-chat__button__no-shop-connection"]';
    // product tab
    this.product_tab = '[data-testid="chat-room__tab__produk"]';
    this.product_tab_name = '[data-testid="crm-shopee-product-tab__text__product-name"]';
    this.product_tab_harga = '[data-testid="crm-shopee-product-tab__text__product-price"]';
    this.product_tab_kirim_ke_chat = '[data-testid="crm-shopee-product-tab__button__send-to-chat"]';
    this.empty_product = '[data-testid="product-list-chat__text__empty-product"]';
    this.product_tab_no_connection_label = '[data-testid="product-list-chat__text__no-shop-connection"]';
    this.product_tab_no_connection_redirection = '[data-testid="product-list-chat__button__no-shop-connection"]';
    // quick reply
    this.quick_message_1 = '[data-testid="chat-room__button__quick-reply-0"]';
    this.quick_message_2 = '[data-testid="chat-room__button__quick-reply-1"]';
    this.chat_room_send_button = '[data-testid="crm-chat__send-button"]';
}

async validateNoChatOpen(newTab= 'No New Tab',shop){
    this.page = newTab !== 'No New Tab' ? newTab : this.page
    // this.page = newPage === 'Guest' ? this.page : newPage
    await expect(this.page.locator(this.shopee_chat_icon)).toBeVisible();
    await expect(this.page.getByText('Buka percakapan di panel kiri.')).toBeVisible({timeout:5000});
}

async accessChatChannel(newTab= 'No New Tab',shop){
    this.page = newTab !== 'No New Tab' ? newTab : this.page
    // this.page = newPage === 'Guest' ? this.page : newPage
    await this.page.waitForTimeout(1000);
    await this.page.waitForSelector(this.chat_channel+shop+'"]');
    // await this.page.getByText(await shop).click();
    await this.page.click(this.chat_channel+shop+'"]');
    await this.page.waitForTimeout(1000);
}

async validateNoChat(newTab= 'No New Tab'){
    this.page = newTab !== 'No New Tab' ? newTab : this.page
    // this.page = newPage === 'Guest' ? this.page : newPage
    await expect(this.page.locator(this.empty_chat_room)).toBeVisible();
    await expect(this.page.locator(this.empty_chat_room)).toHaveText('Tidak ada chat.');
}

async validateNoConnection(newTab= 'No New Tab'){
    this.page = newTab !== 'No New Tab' ? newTab : this.page
    await expect(this.page.locator(this.no_connection_chat)).toBeVisible();
    await expect(this.page.locator(this.no_connection_chat)).toHaveText('Kamu belum memiliki Koneksi Chat Shopee');
    await expect(this.page.locator(this.koneksikan_sekarang_button)).toBeVisible();
}

async searchChatRoom(newTab= 'No New Tab', sender) {
    this.page = newTab !== 'No New Tab' ? newTab : this.page
    await this.page.waitForTimeout(2000);
    await this.page.locator(this.search_icon).isVisible();
    await this.page.click(this.search_icon);
    await this.page.fill(this.search_field, sender);
    // try 
    try {
        // get promotion name on promotion list
        await expect(this.page.locator(this.chat_list_name+ ">> nth=1")).not.toBeVisible({timeout:5000});
        await expect(this.page.locator(this.chat_list_name+">> nth =0")).toHaveText(sender);
    } catch (error) {
        console.log('Need to wait until spesific search result is showing')
        await this.page.waitForTimeout(4000);
        await expect(this.page.locator(this.chat_list_name+">> nth =0")).toHaveText(sender);
    }
}

async validateChatRoomList(newTab= 'No New Tab',shop){
    this.page = newTab !== 'No New Tab' ? newTab : this.page
    await expect(this.page.locator(this.chat_list_name)).toBeVisible();
    await expect(this.page.locator(this.chat_list_shop_name)).toBeVisible();
    await expect(this.page.locator(this.chat_list_message_preview)).toBeVisible();
}

async openChatRoom(newTab= 'No New Tab'){
    this.page = newTab !== 'No New Tab' ? newTab : this.page
    await this.page.click(this.chat_list_name + ">> nth=0");
    await this.page.waitForTimeout(2000);
    await expect(this.page.locator(this.chat_room_view)).toBeVisible();
    await this.page.waitForTimeout(2000);
}

async validateOpenedChatRoom(newTab= 'No New Tab',sender){
    this.page = newTab !== 'No New Tab' ? newTab : this.page
    await expect(this.page.locator(this.chat_room_sender_name)).toHaveText(await sender.sender_name);
    await expect(this.page.locator(this.chat_room_shop_channel+ ">> nth=0")).toHaveText(await sender.sender_shop);
    await expect(this.page.locator(this.chat_room_chat_box)).toBeVisible();
    await expect(this.page.locator(this.chat_room_send_button)).toBeDisabled();
}

async accessOrderTab(newTab= 'No New Tab'){
    this.page = newTab !== 'No New Tab' ? newTab : this.page
    await this.page.click(this.order_tab);
    await this.page.waitForTimeout(2000);
}

async accessProdTab(newTab= 'No New Tab'){
    this.page = newTab !== 'No New Tab' ? newTab : this.page
    await this.page.click(this.product_tab);
    await this.page.waitForTimeout(2000);
}

async validateEmptyOrder(newTab= 'No New Tab',sender){
    this.page = newTab !== 'No New Tab' ? newTab : this.page
    await expect(this.page.locator(this.empty_order, {timeout:20000})).toBeVisible();
    await expect(this.page.locator(this.empty_order, {timeout:20000})).toHaveText('Kamu belum memiliki riwayat order.');
}

async getAndSendProductFirst(newTab= 'No New Tab',product){
    this.page = newTab !== 'No New Tab' ? newTab : this.page
    await expect(this.page.locator(this.product_tab_name+">> nth=0")).toBeVisible();
    product.product_name = await this.page.textContent(this.product_tab_name+">> nth=0");
    product.product_price = await this.page.textContent(this.product_tab_harga+">> nth=0");
    await this.page.click(this.product_tab_kirim_ke_chat+">> nth=0");
    // validate product kirim ke chat is disabled for a while
    await expect(this.page.locator(this.product_tab_kirim_ke_chat+">> nth=0")).toBeDisabled();
    // validate chat preview sent product
    await expect(this.page.locator(this.chat_list_content_preview)).toBeVisible();
    await expect(this.page.locator(this.chat_list_content_preview)).toHaveText('[Produk]');
}

async sendImageAttachment(newTab= 'No New Tab'){
    this.page = newTab !== 'No New Tab' ? newTab : this.page
    // await this.page.setInputFiles(this.chat_room_image_attach, '');
    await expect(this.page.locator(this.chat_room_image_attach)).toBeVisible();
    await this.page.locator(this.chat_room_image_attach).setInputFiles('./utils/source-files/add01.png');
    await this.page.waitForTimeout(5000);
}

async sendQuickReply(newTab= 'No New Tab'){
    this.page = newTab !== 'No New Tab' ? newTab : this.page
    await expect(this.page.locator(this.quick_message_1)).toBeVisible();
    await this.page.click(this.quick_message_1);
    await expect(this.page.locator(this.chat_room_send_button)).toBeEnabled();
    await this.page.click(this.chat_room_send_button);
    await this.page.waitForTimeout(1000);
}

async validateEditChatQuick(newTab= 'No New Tab'){
    this.page = newTab !== 'No New Tab' ? newTab : this.page
    const quick1 = await this.page.textContent(this.quick_message_1);
    await this.page.fill(this.chat_room_chat_box, 'test chat');
    await expect(this.page.locator(this.quick_message_1)).toBeVisible();
    await expect(this.page.locator(this.chat_room_chat_box)).toHaveValue('test chat');
    await this.page.click(this.quick_message_1);
    await expect(this.page.locator(this.chat_room_send_button)).toBeEnabled();
    await expect(this.page.locator(this.chat_room_chat_box)).toHaveValue(quick1);
    await this.page.fill(this.chat_room_chat_box, 'test chat');
    await this.page.click(this.chat_room_send_button);
    await this.page.waitForTimeout(1000);
}

async validateNoChatConnection(newTab= 'No New Tab', channel){
    this.page = newTab !== 'No New Tab' ? newTab : this.page
    // Validate no connection state
    await expect(this.page.locator(this.no_connection__title)).toBeVisible();
    await expect(this.page.locator(this.no_connection__title)).toHaveText('Kamu belum memiliki Koneksi Chat '+ channel);
    await expect(this.page.locator(this.no_connection_description)).toHaveText('Ayo hubungkan sekarang untuk chat dengan pelangganmu secara langsung di Melaka Chat');
    // Validate connect now button is enable
    await expect(this.page.locator(this.koneksikan_sekarang_button)).toBeEnabled();
}

async accessMPChatChannel(newTab= 'No New Tab',channel){
    this.page = newTab !== 'No New Tab' ? newTab : this.page
    switch(channel){
        case('Shopee'):
        await this.page.click(this.shopee_chat_icon, {timeout:20000});
            break;
        case('Tokopedia'):
        await this.page.click(this.tokopedia_chat_icon, {timeout:20000});
            break;
        default:
            throw Error('Please input : Shopee, Tokopedia, Tiktok, or Melaka');
    }
    await this.page.waitForTimeout(1000);
}

async validateNoShopConnection(newTab= 'No New Tab'){
    this.page = newTab !== 'No New Tab' ? newTab : this.page
    await expect(this.page.locator(this.order_tab_no_connection_label)).toBeVisible();
    await expect(this.page.locator(this.order_tab_no_connection_label)).toHaveText('Kamu belum memiliki koneksi marketplace.');
    await expect(this.page.locator(this.order_tab_no_connection_redirection)).toBeVisible();
    await this.accessProdTab(newTab= 'No New Tab');
    await expect(this.page.locator(this.product_tab_no_connection_label)).toBeVisible();
    await expect(this.page.locator(this.product_tab_no_connection_label)).toHaveText('Kamu belum memiliki koneksi marketplace.');
    await expect(this.page.locator(this.product_tab_no_connection_redirection)).toBeVisible();
}

async validateUnverifiedChatPage(newTab= 'No New Tab'){
    this.page = newTab !== 'No New Tab' ? newTab : this.page
    await this.home.checkNotificationReminder();
}

async validateTokopediaShopChannelShown(newTab= 'No New Tab', shop_name) {
    this.page = newTab !== 'No New Tab' ? newTab : this.page
    await expect(this.page.locator(this.chat_channel+shop_name+'"]', {timeout:20000})).toBeVisible();
}

async validateHeaderChatRoom(newTab= 'No New Tab', shop_name, buyer_name) {
    this.page = newTab !== 'No New Tab' ? newTab : this.page

    await expect(this.page.locator(this.chat_room_sender_name, {timeout:20000})).toHaveText(buyer_name);
    await expect(this.page.locator(this.chat_room_shop_channel+ ">> nth=0")).toHaveText(shop_name);
}

async validateSendChatButtonWillDisableWhenReplyChatBoxIsEmpty(newTab= 'No New Tab') {
    this.page = newTab !== 'No New Tab' ? newTab : this.page

    // Validate send chat button is disable
    await expect(this.page.locator(this.chat_room_send_button, {timeout:20000})).toBeDisabled();
}

async validateSendChatButtonWillEnableWhenReplyChatBoxIsNotEmpty(newTab= 'No New Tab') {
    this.page = newTab !== 'No New Tab' ? newTab : this.page
    const chat_text = 'Hallo'

    // Input chat on reply chat text area
    await this.page.fill(this.chat_room_chat_box, chat_text, {timeout:50000})
    // Validate send chat button is enable
    await expect(this.page.locator(this.chat_room_send_button, {timeout:20000})).toBeEnabled();
}

async validateEmptyProduct(newTab= 'No New Tab') {
    this.page = newTab !== 'No New Tab' ? newTab : this.page
    
    // Click product tab on chat room list
    await this.accessProdTab(newTab= 'No New Tab')
    // Validate empty product state 
    await expect(this.page.locator(this.empty_product, {timeout:20000})).toBeVisible();
    await expect(this.page.locator(this.empty_product, {timeout:20000})).toHaveText('Kamu belum memiliki data produk.');
}

async replyBuyerChat(newTab= 'No New Tab', chat_text) {
    this.page = newTab !== 'No New Tab' ? newTab : this.page

    // Validate user can reply buyer chat using free text
    await this.page.fill(this.chat_room_chat_box, chat_text);
    await this.page.click(this.chat_room_send_button);
    // Validate new reply chat shown on chat room
    await expect(this.page.locator(`//div[@class="flex flex-col gap-2 p-2 rounded-tl-xl rounded-tr-xl rounded-bl-xl bg-neutral-100"]//following::p[contains(text(),"${chat_text}")]`, {timeout:50000})).toBeVisible();
}

}

module.exports = {MelakaCrmPage};