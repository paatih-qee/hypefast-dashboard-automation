const { expect, chromium } = require("@playwright/test");

class MailtrapAPI
{

constructor(apiContext)
{
    this.apiContext = apiContext;
    this.body_email_iframe = '[data-test-id="message_view_iframe"]';
    this.marketplace_connection_email_message= '[data-testid="email__text__email-message"]';
}

async getInboxMessages(inbox_name, query){
    const accountId = process.env.MAILTRAP_ACCOUNT_ID
    const devInboxId = process.env.MAILTRAP_DEV_INBOX_ID
    const myInboxId = process.env.MAILTRAP_MY_INBOX_ID
    const token = process.env.MAILTRAP_TOKEN

    let inboxId = inbox_name == 'my inbox' ? myInboxId : devInboxId
    let endpoint = `/accounts/${accountId}/inboxes/${inboxId}/messages`;

    console.log(process.env.MAILTRAP_API_BASE_URL + endpoint);

    let response = await this.apiContext.get(process.env.MAILTRAP_API_BASE_URL + endpoint, {
        headers: {
            'Content-type':'application/json',
            'Accept':'application/json',
            'Api-Token': token
        }
    });

    let apiResponse = await response.json();
    console.log('status: '+ response.status());
    let message_id = null ;
    // assertion
    expect(response.status()).toEqual(200);

    switch (inbox_name) {
        case ('my inbox'):
            for (let i = 0; i < apiResponse.length; i++) {
                if (apiResponse[i].to_email === query) {
                    message_id = apiResponse[i].id;
                    console.log('response: '+ JSON.stringify(apiResponse[i]));
                  break;
                }
            }
            break;
        case ('dev environment'):
            for (let i = 0; i < apiResponse.length; i++) {
                if (apiResponse[i].subject === query) {
                    message_id = apiResponse[i].id;
                    //console.log('response: '+ JSON.stringify(apiResponse[i]));
                  break;
                }
            }
            break;
        default:
            throw Error('Please input : my inbox or dev environment');
    }
    //console.log(message_id);
    return message_id;
}

async getHTMLEmailMessage(inbox_name, message_id){
    const accountId = process.env.MAILTRAP_ACCOUNT_ID
    const devInboxId = process.env.MAILTRAP_DEV_INBOX_ID
    const myInboxId = process.env.MAILTRAP_MY_INBOX_ID
    const token = process.env.MAILTRAP_TOKEN

    let inboxId = inbox_name == 'my inbox' ? myInboxId : devInboxId
    let endpoint = `/accounts/${accountId}/inboxes/${inboxId}/messages/${message_id}/body.html`;
    console.log(process.env.MAILTRAP_API_BASE_URL + endpoint);

    let response = await this.apiContext.get(process.env.MAILTRAP_API_BASE_URL + endpoint, {
        headers: {
            'Content-type':'application/json',
            'Accept':'text/html',
            'Api-Token': token
        }
    });
    let email_content = await response.body();
    //console.log('status: '+ response.status());
    console.log('response: '+ email_content.toString());

    // assertion
    expect(response.status()).toEqual(200);

    return email_content.toString();
}

async validateContent(email_content){
    const browser = await chromium.launch();
    const page = await browser.newPage();

    await page.setContent(email_content);
    await page.waitForSelector('[data-testid="email__text__email-message"]');
    await expect(page.locator(this.marketplace_connection_email_message).nth(0)).toHaveText('Kamu perlu melakukan koneksi ulang dengan toko online berikut:');
    await expect(page.locator(this.marketplace_connection_email_message).nth(1)).toHaveText('Lakukan koneksi ulang untuk memperoleh data dari toko online tersebut.');
}

}
module.exports = {MailtrapAPI};