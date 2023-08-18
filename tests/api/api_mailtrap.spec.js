const {test, request} = require('@playwright/test');
const {MailtrapAPI} = require('../../utils/api/MailtrapAPI');

let apiContext, api;

test.beforeAll(async()=>
{
    apiContext = await request.newContext();
    api = new MailtrapAPI(apiContext);
});

test('Get My Inbox list messages ( @mailtrap_api )', async ({request})=>
{
    const inbox_name = 'my inbox';
    const email = 'test_swqdt@mail.com';

    let message_id = await api.getInboxMessages(inbox_name,email);
    await api.getHTMLEmailMessage(inbox_name, message_id);
});

test('Get Dev Environment Inbox list messages ( @mailtrap_api )', async ({request})=>
{
    const inbox_name = 'dev environment';
    const subject = "[Melaka] Koneksi TikTok Shop-mu Kedaluwarsa!"

    let message_id = await api.getInboxMessages(inbox_name, subject);
    let html = await api.getHTMLEmailMessage(inbox_name, message_id);
    await api.validateContent(html)
});