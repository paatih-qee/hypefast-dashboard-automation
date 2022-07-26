const { expect } = require("@playwright/test");

class MailtrapPage {

constructor(page) {
    this.page = page;
    this.url = process.env.MAILTRAP_URL;
    // Login Page
    this.email_text_field = '#user_email';
    this.next_button = '.login_next_button';
    this.password_text_field = '#user_password';
    this.login_button = '[value = "Log In"]';
    // Sandbox - Inbox
    this.inbox_menu = '[data-test-id="Inboxes"]';
    this.inbox_name_link = '.inbox_name';
    this.search_field = '[name="quick_filter"]';
    this.message_list = '[data-test-id="messages_list"] > ul >li'
    this.to_email_list = '.to_email';
    // Email Content
    this.html_tab = '#html_tab';
    this.body_email_html = '#html_tabpanel';
    this.body_email_iframe = '[data-test-id="message_view_iframe"]';
    // Button verification
    this.verifiy_email_button = '[data-test-id="mailtrap__button__verify-email"]'
    this.reset_password_button = '[data-test-id="mailtrap__button__reset-password"]'
}

async loginToMailtrap() {
    await this.page.goto(url);
    await this.page.waitForSelector(this.email_text_field);
    // input email
    await this.page.click(this.email_text_field);
    await this.page.fill(this.email_text_field, process.env.MAILTRAP_USER_EMAIL);
    await this.page.click(this.next_button);
    // input password
    await this.page.waitForSelector(this.password_text_field);
    await this.page.click(this.password_text_field);
    await this.page.fill(this.password_text_field, process.env.MAILTRAP_USER_PASSWORD);
    await this.page.click(this.login_button);
    await this.page.waitForSelector(this.inbox_menu);
    await expect(this.page).toHaveURL(/.*\/inboxes/);
}

async verifyEmail() {
    const email = 'testautomation@email.com'
    await this.loginToMailtrap();
    await this.searchEmailonInbox(email);
    await this.page.waitForSelector(this.message_list);
    await this.page.click(this.message_list);
    await this.page.click(this.html_tab);
    await this.page.waitForSelector(this.body_email_html);
    // handling frame email
    const frame = this.page.frame(this.body_email_iframe);
    await frame.click(this.verifiy_email_button)
}

async resetPassword() {
    const email = 'testautomation@email.com'
    await this.loginToMailtrap();
    await this.searchEmailonInbox(email);
    await this.page.waitForSelector(this.message_list);
    await this.page.click(this.message_list);
    await this.page.click(this.html_tab);
    await this.page.waitForSelector(this.body_email_html);
    // handling frame email
    const frame = this.page.frame(this.body_email_iframe);
    await frame.click(this.reset_password_button);
}

async searchEmailonInbox(email) {
    await this.page.click(this.inbox_menu);
    await this.page.click(this.search_field);
    await this.page.fill(this.search_field, email);
    await this.page.locator(this.search_field).press('Enter');
}
}
module.exports = {MailtrapPage};
