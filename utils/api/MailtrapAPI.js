const { expect } = require("@playwright/test");

class MailtrapAPI
{

constructor(apiContext)
{
    this.apiContext = apiContext;
}

async getInboxMessages(inbox_name){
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
    let message_id = apiResponse[0].id
    console.log('status: '+ response.status());
    console.log('response: '+ JSON.stringify(apiResponse));

    // assertion
    expect(response.status()).toEqual(200);
    //console.log(message_id)
    return message_id
}

async getHTMLEmailMessage(inbox_name, message_id){
    const accountId = process.env.MAILTRAP_ACCOUNT_ID
    const devInboxId = process.env.MAILTRAP_DEV_INBOX_ID
    const myInboxId = process.env.MAILTRAP_MY_INBOX_ID
    const token = process.env.MAILTRAP_TOKEN

    let inboxId = inbox_name == 'my inbox' ? myInboxId : devInboxId
    let endpoint = `accounts/${accountId}/inboxes/${inboxId}/messages/${message_id}/body.html`;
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
    console.log('response: '+ JSON.stringify(apiResponse));

    // assertion
    expect(response.status()).toEqual(200);
}

}
module.exports = {MailtrapAPI};