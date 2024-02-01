const { expect } = require("@playwright/test");
const {LoginPage} = require('./../pages/saas-dashboard/LoginPage');
const dateFormater = require('./dateFormater');

class MailtrapPage {

constructor(page) {
    this.loginPage = new LoginPage(this.page);
    this.page = page;
    this.url = process.env.MAILTRAP_URL;
    // Login Page
    this.email_text_field = '#user_email';
    this.next_button = '.login_next_button';
    this.password_text_field = '#user_password';
    this.login_button = '[value = "Log In"]';
    // Sandbox - Inbox
    this.inbox_menu = '[data-test-id="Inboxes"]';
    this.inbox_name_link = '//*[text()="My Inbox"]';
    this.search_field = '[name="quick_filter"]';
    this.message_list = '[data-test-id="messages_list"] > ul >li'
    this.to_email_list = '.to_email';
    // Email Content
    this.body_email_html = '#html_tabpanel';
    this.body_email_iframe = '[data-test-id="message_view_iframe"]';
    // Button verification
    this.verifiy_email_button = '[data-testid="email__button__verifikasi-email"]'
    this.reset_password_button = '//a[contains(@href,"https://dashboard.staging.melaka.io/api/accounts/self-service/verification?")]/span'
    // Marketing dashboard adaptation - email notif
    this.promotion_type = '[data-testid="email__text__promotion-type"]';
    this.promotion_name = '[data-testid="email__text__promotion-name"]';
    this.promotion_status = '[data-testid="email__text__status-proses"]';
    this.product_detail_button = '[data-testid="email__button__lihat-promosi"]';
    // Marketplace Connection - email notif to admin
    this.marketplace_connection_email_message= '[data-testid="email__text__email-message"]';
    this.marketplace_connection_user_id= '[data-testid="email__text__user-id"]';
    this.marketplace_connection_toko_online = '[data-testid="email__text__marketplace-name"]';
    this.marketplace_connection_waktu_permintaan = '[data-testid="email__text__request-datetime"]';
    this.marketplace_connection_shop_url= '[data-testid="email__text__shop_url"]';
    // Success Participate Events
    this.details_events_email_title = '[data-testid="email__text__events-title"]';
    this.details_events_banner_img = '[data-testid="email__img__events-banner"]';
    this.details_events_title = '[data-testid="email__text__events-title"]';
    this.details_events_description_title = '[data-testid="email__text__events-description__title"]';
    this.details_events_description = '[data-testid="email__text__events-description"]';
    this.details_events_location_title = '[data-testid="email__text__events-location__title"]';
    this.details_events_zoom_link = '[data-testid="email__text-link__events-zoom-link"]';
    this.details_events_datetime_title = '[data-testid="email__text__events-datetime__title"]';
    this.details_events_date = '[data-testid="email__text__events-date"]';
    this.details_events_time = '[data-testid="email__text__events-time"]';
    this.details_events_add_to_calendar_button = '[data-testid="email__button__add-events-to-calendar"]';
    this.details_events_detail_link = '[data-testid="email__text-link__detail-events"]';
    this.dev_environment_inbox = 'text="Dev Environtment"'
    this.my_inbox = '[title="My Inbox"]'
    // Expired Connection
    this.expired_connection_title = '(//h1[contains(text(),"Koneksi Toko Online Kedaluwarsa!")])[1]';

    // Bank Account Confirmation
    this.subject_email_bank_account_confirmation = '//h1[contains(text(),"Verifikasi Penambahan Akun Tujuan Penarikan Saldo")]'
    this.banner_image = 'tr > td > div > a > img'
    this.confirmation_button = '[data-testid="email__button__verifikasi-email"]'

    // Sub Account Setup Password
    this.subject_sub_account_setup_password = '//h1[contains(text(), "Telah Mengundangmu Untuk Bergabung di Melaka!")]';
    this.confirmation_button_setup_password = '[data-testid="email__button__subaccount-setup-password"]';
    
    //import product
    this.import_email_greeting = '[data-testid="email__text__import-email-greeting"]';
    this.import_file_name = '[data-testid="email__text__import-file-name"]';
    this.import_total_sku_added = '[data-testid="email__text__import-total-sku-added"]';
    this.import_status = '[data-testid="email__text__import-status"]';
}

async loginToMailtrap(inbox) {
    try {
        await this.page.goto(this.url, {timeout:30000});
      } catch (err) {
        console.log('will reload, load mailtrap page is timed out:', err);
        await this.page.reload();
      }
    await this.page.waitForSelector(this.email_text_field,{timeout:10000});
    // input email
    await this.page.click(this.email_text_field);
    await this.page.fill(this.email_text_field, process.env.MAILTRAP_USER_EMAIL);
    await this.page.click(this.next_button);
    // input password
    await this.page.waitForSelector(this.password_text_field);
    await this.page.click(this.password_text_field);
    await this.page.fill(this.password_text_field, process.env.MAILTRAP_USER_PASSWORD);
    await this.page.click(this.login_button);
    if (inbox == 'my inbox'){
        await this.goToMyInbox();
    } else {
        await this.goToDevEnvironmentInbox();
    }
    await this.page.waitForSelector(this.inbox_menu);
    await expect(this.page).toHaveURL(/.*\/inboxes/);
}

async goToDevEnvironmentInbox(){
    await this.page.waitForSelector(this.dev_environment_inbox);
    await this.page.click(this.dev_environment_inbox);
}

async goToMyInbox(){
    await this.page.locator(this.my_inbox).isVisible();
    await this.page.waitForSelector(this.my_inbox);
    await this.page.click(this.my_inbox);
}

async verifyEmail(email) {
    await this.loginToMailtrap('my inbox');
    await this.searchEmailonInbox(email);
    await this.page.waitForSelector(this.message_list);
    await this.page.click(this.message_list);
    await this.page.waitForSelector(this.body_email_html);
    const [newPage] = await Promise.all([
        this.page.waitForEvent('popup'),
        await this.page.frameLocator(this.body_email_iframe).locator(this.verifiy_email_button).click()
    ]);
    await newPage.waitForLoadState();
    await expect(newPage).toHaveURL(/.*\/dashboard*/);
    await newPage.waitForTimeout(5000);
    await newPage.close();
}

async newVerifyEmail(email) {
    await this.loginToMailtrap('my inbox');
    await this.searchEmailonInbox(email);
    await this.page.waitForSelector(this.message_list);
    await this.page.click(this.message_list);
    await this.page.waitForSelector(this.body_email_html);
    const [newPage] = await Promise.all([
        this.page.waitForEvent('popup'),
        await this.page.frameLocator(this.body_email_iframe).locator(this.verifiy_email_button).click()
    ]);
    await newPage.waitForLoadState();
    await expect(newPage).toHaveURL(/.*\/business-information*/);
    await newPage.waitForTimeout(5000);
    await newPage.close();
}

async verifyEmailWithoutLogin(email) {
    try {
        await this.page.goto(this.url, {timeout:30000});
      } catch (err) {
        console.log('will reload, load mailtrap page is timed out:', err);
        await this.page.reload();
    }
    await this.goToMyInbox();
    await this.searchEmailonInbox(email);
    await this.page.waitForSelector(this.message_list);
    await this.page.click(this.message_list);
    await this.page.waitForSelector(this.body_email_html);
    const [newPage] = await Promise.all([
        this.page.waitForEvent('popup'),
        await this.page.frameLocator(this.body_email_iframe).locator(this.verifiy_email_button).click()
    ]);
    await newPage.waitForLoadState();
    await expect(newPage).toHaveURL(/.*\/dashboard*/);
    await newPage.close();
}

async verifyPromotionCreation(subject_email,promotion_data,creation_status) {
    await this.loginToMailtrap('dev env');
    await this.searchEmailonInbox(subject_email);
    await this.page.click(this.message_list);
    await this.page.waitForSelector(this.body_email_html);
    //verify isi email
    //await expect(this.page.frameLocator(this.body_email_iframe).locator(this.promotion_type)).toContainText(await promotion_data.promotion_type); //https://hypefast-it.atlassian.net/browse/SAAS-2227
    await expect(this.page.frameLocator(this.body_email_iframe).locator(this.promotion_name)).toHaveText(await promotion_data.promotion_name);
    await expect(this.page.frameLocator(this.body_email_iframe).locator(this.promotion_status)).toHaveText(creation_status);
    const [newPage] = await Promise.all([
        this.page.waitForEvent('popup'),
        await this.page.frameLocator(this.body_email_iframe).locator(this.product_detail_button).click()
    ]);
    await newPage.waitForLoadState();
    await expect(newPage).toHaveURL(/.*\/promotion-list/);
    await newPage.close();
}

async verifyPromotionCreationMulti(subject_email_shopee,subject_email_tokopedia,promotion_data,creation_status) {
    await this.loginToMailtrap('dev env');
    //shopee email
    await this.searchEmailonInbox(subject_email_shopee);
    await this.page.waitForSelector(this.message_list);
    await this.page.click(this.message_list);
    await this.page.waitForSelector(this.body_email_html);
    //verify isi email
    //await expect(this.page.frameLocator(this.body_email_iframe).locator(this.promotion_type)).toContainText(await promotion_data.promotion_type); //https://hypefast-it.atlassian.net/browse/SAAS-2227
    await expect(this.page.frameLocator(this.body_email_iframe).locator(this.promotion_name)).toHaveText(await promotion_data.promotion_name);
    await expect(this.page.frameLocator(this.body_email_iframe).locator(this.promotion_status)).toHaveText(creation_status);
    const [newPage1] = await Promise.all([
        this.page.waitForEvent('popup'),
        await this.page.frameLocator(this.body_email_iframe).locator(this.product_detail_button).click()
    ]);
    await newPage1.waitForLoadState();
    await expect(newPage1).toHaveURL(/.*\/promotion-list/);
    await newPage1.close();
    //tokopedia email
    await this.searchEmailonInbox(subject_email_tokopedia);
    await this.page.waitForSelector(this.message_list);
    await this.page.click(this.message_list);
    await this.page.waitForSelector(this.body_email_html);
    //verify isi email
    //await expect(this.page.frameLocator(this.body_email_iframe).locator(this.promotion_type)).toContainText(await promotion_data.promotion_type); //https://hypefast-it.atlassian.net/browse/SAAS-2227
    await expect(this.page.frameLocator(this.body_email_iframe).locator(this.promotion_name)).toHaveText(await promotion_data.promotion_name);
    await expect(this.page.frameLocator(this.body_email_iframe).locator(this.promotion_status)).toHaveText(creation_status);
    const [newPage] = await Promise.all([
        this.page.waitForEvent('popup'),
        await this.page.frameLocator(this.body_email_iframe).locator(this.product_detail_button).click()
    ]);
    await newPage.waitForLoadState();
    await expect(newPage).toHaveURL(/.*\/promotion-list/);
    await newPage.close();
}

async verifyGetTwoInbox(email) {
    await this.loginToMailtrap('my inbox');
    await this.page.waitForTimeout(3000);
    await this.searchEmailonInbox(email);
    await this.page.waitForSelector(this.message_list);
    await this.page.click(this.message_list);
    await this.page.waitForSelector(this.body_email_html);
    await this.page.locator(this.message_list).first().waitFor();
    expect(await this.page.locator('//span[contains(@class,"to_email") and contains(text(), "'+email+'")]').count()).toEqual(2)
}

async resetPassword(email) {
    await this.loginToMailtrap('my inbox');
    await this.searchEmailonInbox(email);
    await this.page.waitForSelector(this.message_list);
    await this.page.click(this.message_list);
    await this.page.waitForSelector(this.body_email_html);
}

async searchEmailonInbox(email) {
    await this.page.locator(this.search_field).isVisible();
    await this.page.click(this.search_field);
    await this.page.fill(this.search_field, email);
    await this.page.locator(this.search_field).press('Enter');
    await this.page.waitForTimeout(2000);
}

async verifyNewEmail(email) {
    await this.page.goto(this.url);
    await this.goToMyInbox();
    await this.searchEmailonInbox(email);
    await this.page.waitForSelector(this.message_list);
    await this.page.click(this.message_list);
    await this.page.waitForSelector(this.body_email_html);
    const [newPage] = await Promise.all([
        this.page.waitForEvent('popup'),
        await this.page.frameLocator(this.body_email_iframe).locator(this.verifiy_email_button).click()
    ]);
    await newPage.waitForLoadState();
    await newPage.close();
}

async verifyParticipateEvents(events) {
    // var start_time = dateFormater.formatTime(events.start_time);
    // var end_time = dateFormater.formatTime(events.end_time);
    // var date = dateFormater.formatDate(events.start_time);
    // var time = start_time + ' - ' + end_time;
    console.log(events);
    var subject_email = `Event ${events.title} confirmation`
    // open email
    await this.loginToMailtrap('Dev Environtment');
    await this.searchEmailonInbox(subject_email);
    await this.page.waitForSelector(this.message_list);
    await this.page.click(this.message_list);
    await this.page.waitForSelector(this.body_email_html);
    //verify success participating events email contents
    await expect(this.page.frameLocator(this.body_email_iframe).locator(this.details_events_email_title)).toHaveText('Selamat! Kamu telah terdaftar sebagai peserta.');
    await expect(this.page.frameLocator(this.body_email_iframe).locator(this.details_events_banner_img)).toBeVisible();
    await expect(this.page.frameLocator(this.body_email_iframe).locator(this.details_events_title)).toHaveText(await events.title);
    await expect(this.page.frameLocator(this.body_email_iframe).locator(this.details_events_description_title)).toHaveText('Tentang Webinar');
    await expect(this.page.frameLocator(this.body_email_iframe).locator(this.details_events_description)).toHaveText(await events.description);
    await expect(this.page.frameLocator(this.body_email_iframe).locator(this.details_events_location_title)).toHaveText('Lokasi');
    await expect(this.page.frameLocator(this.body_email_iframe).locator(this.details_events_zoom_link)).toHaveText('Zoom Link: ' + events.link);
    await expect(this.page.frameLocator(this.body_email_iframe).locator(this.details_events_datetime_title)).toHaveText('Tanggal & Waktu');
    await expect(this.page.frameLocator(this.body_email_iframe).locator(this.details_events_date)).toHaveText(date);
    await expect(this.page.frameLocator(this.body_email_iframe).locator(this.details_events_time )).toHaveText(time);
    await expect(this.page.frameLocator(this.body_email_iframe).locator(this.details_events_add_to_calendar_button)).toBeEnabled();
    await expect(this.page.frameLocator(this.body_email_iframe).locator(this.details_events_detail_link)).toBeVisible();
}

async addToCalendarFromEmail(){
    await this.page.click(this.details_events_add_to_calendar_button);
}

async openDetailsEventFromEmail(data_events){
    await this.page.click(this.details_events_detail_link);
}

async verifyExpiredEmailConnection(marketplace, login_state, email) {
    await this.loginToMailtrap('Dev Environment');
    await this.searchEmailonInbox(email);
    await this.page.waitForSelector(this.message_list);
    await this.page.click(this.message_list);
    await this.page.waitForSelector(this.body_email_html);

    // Verify connection expired e-mail
    await expect(this.page.locator(this.expired_connection_title)).toBeVisible({timeout: 10000});
    await expect(this.page.frameLocator(this.body_email_iframe).locator(this.marketplace_connection_email_message).nth(0)).toContainText('Kamu perlu melakukan koneksi ulang dengan toko online berikut:');
    await expect(this.page.frameLocator(this.body_email_iframe).locator(this.product_detail_button + ' span')).toHaveText('Lihat Koneksi Toko Online');
    if (marketplace.name.toLowerCase().includes('tiktok')) {
        await expect(this.page.frameLocator(this.body_email_iframe).locator(this.marketplace_connection_toko_online).nth(0)).toHaveText('TikTok Shop');
    }

    // Click e-mail connection expired link
    const [expiredCon] = await Promise.all([
        this.page.waitForEvent('popup'),
        // await this.page.frameLocator(this.body_email_iframe).locator(this.expired_connection_link).click()
        await this.page.frameLocator(this.body_email_iframe).locator(this.product_detail_button + ' span').click()
    ]);
    await expiredCon.waitForLoadState();

    // Verify Melaka URL page after clicking expired email notification
    if (login_state.toLowerCase() === 'login') {
        await expect(expiredCon).toHaveURL(/marketplace-connections/);
    } else if (login_state.toLowerCase() === 'logout') {
        await expect(expiredCon).toHaveURL(/.login/);
    } else {
        throw Error('For verifyExpiredEmailConnection, please input login_state of: login or logout');
    }
    await expiredCon.close();
}

async openDevInboxWithoutLogin(){
    await this.page.goto(this.url, {timeout:30000});
    await this.goToDevEnvironmentInbox();
}

async verifyBankAccountWithoutLogin(bank_account, account) {
    let original_date = dateFormater.getTomorrowDateTime();
    let originalString = original_date.toString();
    let expired_time = originalString.slice(0, -3);
    const footer_disclaimer = 'Harap abaikan email ini bila kamu tidak mengajukan penambahan atau pengubahan akun bank.'
    const greetings = 'Halo '+await account.name+','
    const body_header = 'Kamu baru saja mengajukan Akun Bank Tujuan Penarikan dengan perincian sebagai berikut:'

    try {
        await this.openDevInboxWithoutLogin()
    } catch (error) {
        await this.loginToMailtrap('dev env');
    }
    await this.searchEmailonInbox(await account.email);
    await this.page.click(this.message_list);
    await this.page.waitForSelector(this.body_email_html);
    //verify email content
    await expect(this.page.locator(this.subject_email_bank_account_confirmation)).toHaveText('Verifikasi Penambahan Akun Tujuan Penarikan Saldo');
    await expect(this.page.frameLocator(this.body_email_iframe).locator('tr > td > p').nth(0)).toHaveText(greetings);
    await expect(this.page.frameLocator(this.body_email_iframe).locator('tr > td > p').nth(1)).toHaveText(body_header);
    await expect(this.page.frameLocator(this.body_email_iframe).locator('tr > td > p').nth(2)).toHaveText('Nama Bank');
    await expect(this.page.frameLocator(this.body_email_iframe).locator('tr > td > p').nth(3)).toHaveText(bank_account.bank);
    await expect(this.page.frameLocator(this.body_email_iframe).locator('tr > td > p').nth(4)).toHaveText('Nomor Rekening');
    await expect(this.page.frameLocator(this.body_email_iframe).locator('tr > td > p').nth(5)).toHaveText(bank_account.number);
    await expect(this.page.frameLocator(this.body_email_iframe).locator('tr > td > p').nth(6)).toHaveText('Nama Pemilik Rekening');
    await expect(this.page.frameLocator(this.body_email_iframe).locator('tr > td > p').nth(7)).toHaveText(bank_account.name);
    await expect(this.page.frameLocator(this.body_email_iframe).locator('tr > td > p').nth(8)).toContainText('Silakan melakukan konfirmasi sebelum');
    await expect(this.page.frameLocator(this.body_email_iframe).locator('tr > td > p').nth(8)).toContainText(expired_time);
    await expect(this.page.frameLocator(this.body_email_iframe).locator(this.confirmation_button)).toHaveText('Konfirmasi Akun Bank Tujuan Penarikan');
    await expect(this.page.frameLocator(this.body_email_iframe).locator('tr > td > p').nth(9)).toHaveText(footer_disclaimer);
    const [newPage] = await Promise.all([
        this.page.waitForEvent('popup'),
        await this.page.frameLocator(this.body_email_iframe).locator(this.confirmation_button).click()
    ]);
    await newPage.waitForLoadState();
    await expect(newPage).toHaveURL(/.*\/payment\?verify=[a-zA-Z0-9-]+/);
    await newPage.close();
}

async verifyBankAccount(bank_account, account) {
    let expired_time = dateFormater.getTomorrowDateTime();
    const footer_disclaimer = 'Harap abaikan email ini bila kamu tidak mengajukan penambahan atau pengubahan akun bank.'
    const greetings = 'Halo '+await account.name+','
    const body_header = 'Kamu baru saja mengajukan Akun Bank Tujuan Penarikan dengan perincian sebagai berikut:'

    try {
        await this.loginToMailtrap('dev env');
    } catch (error) {
        await this.openDevInboxWithoutLogin()
    }
    await this.searchEmailonInbox(await account.email);
    await this.page.click(this.message_list);
    await this.page.waitForSelector(this.body_email_html);
    //verify email content
    await expect(this.page.locator(this.subject_email_bank_account_confirmation)).toHaveText('Verifikasi Penambahan Akun Tujuan Penarikan Saldo');
    await expect(this.page.frameLocator(this.body_email_iframe).locator('tr > td > p').nth(0)).toHaveText(greetings);
    await expect(this.page.frameLocator(this.body_email_iframe).locator('tr > td > p').nth(1)).toHaveText(body_header);
    await expect(this.page.frameLocator(this.body_email_iframe).locator('tr > td > p').nth(2)).toHaveText('Nama Bank');
    await expect(this.page.frameLocator(this.body_email_iframe).locator('tr > td > p').nth(3)).toHaveText(bank_account.bank);
    await expect(this.page.frameLocator(this.body_email_iframe).locator('tr > td > p').nth(4)).toHaveText('Nomor Rekening');
    await expect(this.page.frameLocator(this.body_email_iframe).locator('tr > td > p').nth(5)).toHaveText(bank_account.number);
    await expect(this.page.frameLocator(this.body_email_iframe).locator('tr > td > p').nth(6)).toHaveText('Nama Pemilik Rekening');
    await expect(this.page.frameLocator(this.body_email_iframe).locator('tr > td > p').nth(7)).toHaveText(bank_account.name);
    await expect(this.page.frameLocator(this.body_email_iframe).locator('tr > td > p').nth(8)).toContainText('Silakan melakukan konfirmasi sebelum');
    await expect(this.page.frameLocator(this.body_email_iframe).locator('tr > td > p').nth(8)).toContainText(expired_time);
    await expect(this.page.frameLocator(this.body_email_iframe).locator(this.confirmation_button)).toHaveText('Konfirmasi Akun Bank Tujuan Penarikan');
    await expect(this.page.frameLocator(this.body_email_iframe).locator('tr > td > p').nth(9)).toHaveText(footer_disclaimer);
    await this.page.waitForTimeout(2000);
    const [newPage] = await Promise.all([
        this.page.waitForEvent('popup'),
        await this.page.frameLocator(this.body_email_iframe).locator(this.confirmation_button).click()
    ]);
    await newPage.waitForLoadState();
    await expect(newPage).toHaveURL(/.*\/payment\?verify=[a-zA-Z0-9-]+/);
    await newPage.waitForTimeout(5000);
    await newPage.close();
}

async subAccountSetupPassword(parentAccountName, account){
    await this.page.waitForTimeout(2000);
    let page = this.page
    try {
        await this.loginToMailtrap('dev env');
    } catch (error) {
        await this.openDevInboxWithoutLogin()
    }
    await this.searchEmailonInbox(await account.email_title);
    await this.page.click(this.message_list);
    await this.page.waitForSelector(this.body_email_html);
    // verify email content
    await expect(this.page.locator(this.subject_sub_account_setup_password)).toHaveText(parentAccountName + ' Telah Mengundangmu Untuk Bergabung di Melaka!');
    await expect(this.page.frameLocator(this.body_email_iframe).locator('tr > td > p').nth(0)).toHaveText('Halo ' + account.name + ',');
    await expect(this.page.frameLocator(this.body_email_iframe).locator('tr > td > p').nth(1)).toHaveText(parentAccountName + ' telah mengundangmu untuk mengelola toko di Melaka. Harap lakukan konfirmasi dan atur kata sandimu dengan menekan tombol dibawah ini.');
    await this.page.waitForTimeout(2000);
    const [newPage] = await Promise.all([
        this.page.waitForEvent('popup'),
        await this.page.frameLocator(this.body_email_iframe).locator('[class="redirect-button-desktop"]').last().click()
    ]);
    await newPage.waitForLoadState();
    await expect(newPage).toHaveURL(/.*\/setup-password*/);
    page = newPage
    return page;
}

async verifyImportProduct(status,subject_email,acc_name,filename) {
    await this.loginToMailtrap('dev env');
    await this.searchEmailonInbox(subject_email);
    await this.page.click(this.message_list);
    await this.page.waitForSelector(this.body_email_html);
    //verify isi email
    switch (status.toLowerCase()) {
        case "gagal":
            await expect(this.page.frameLocator(this.body_email_iframe).locator(this.import_email_greeting)).toHaveText(' Halo ' +acc_name+', ');
            await expect(this.page.frameLocator(this.body_email_iframe).locator(this.import_file_name)).toHaveText(filename);
            await expect(this.page.frameLocator(this.body_email_iframe).locator(this.import_total_sku_added)).toHaveText('0 produk');
            await expect(this.page.frameLocator(this.body_email_iframe).locator(this.import_status)).toHaveText(status);
            break;
        case "berhasil sebagian":
            await expect(this.page.frameLocator(this.body_email_iframe).locator(this.import_email_greeting)).toHaveText(' Halo ' +acc_name+', ');
            await expect(this.page.frameLocator(this.body_email_iframe).locator(this.import_file_name)).toHaveText(filename);
            await expect(this.page.frameLocator(this.body_email_iframe).locator(this.import_total_sku_added)).toHaveText('1 dari 4 produk');
            await expect(this.page.frameLocator(this.body_email_iframe).locator(this.import_status)).toHaveText(status);
            break;
        case "berhasil":
            await expect(this.page.frameLocator(this.body_email_iframe).locator(this.import_email_greeting)).toHaveText(' Halo ' +acc_name+', ');
            await expect(this.page.frameLocator(this.body_email_iframe).locator(this.import_file_name)).toHaveText(filename);
            await expect(this.page.frameLocator(this.body_email_iframe).locator(this.import_total_sku_added)).toHaveText('1 produk');
            await expect(this.page.frameLocator(this.body_email_iframe).locator(this.import_status)).toHaveText(status);
            break;
        default:
            console.error('input status import');
    }    
}

}
module.exports = {MailtrapPage};
