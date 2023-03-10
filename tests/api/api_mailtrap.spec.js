const {test, request} = require('@playwright/test');
const {MailtrapAPI} = require('../../utils/api/MailtrapAPI');

test.beforeAll(async()=>
{
    const apiContext = await request.newContext();
    api = new MailtrapAPI(apiContext);
});

test('Get My Inbox list messages ( @mailtrap_api )', async ({request})=>
{
    const inbox_name = 'my inbox';
    let message_id = await api.getInboxMessages(inbox_name);
    await api.getHTMLEmailMessage(inbox_name, message_id);
});

test('Get Dev Environment Inbox list messages ( @mailtrap_api )', async ({request})=>
{
    const inbox_name = 'dev environment';
    let message_id = await api.getInboxMessages(inbox_name);
    await api.getHTMLEmailMessage(inbox_name, message_id);
});