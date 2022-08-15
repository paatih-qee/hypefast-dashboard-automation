const {test} = require('@playwright/test');
const {APILogin} = require('../../api/saas-api-utils/APILogin');

test.only('@api API login', async ({ request })=>
{
    const flowIdResponse = await request.get(process.env.SAAS_DASHBOARD_STAGING_URL+'/api/.ory/self-service/login/browser',
    {
        headers:{'Content-Type'  : 'application/json'},
    });
    responseJson = flowIdResponse.json();
    console.log(responseJson);

});
