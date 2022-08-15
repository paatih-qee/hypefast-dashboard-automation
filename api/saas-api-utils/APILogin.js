class APILogin
{

    constructor(apiContext)
    {
        this.apiContext = apiContext;
    }

    async getFlowId()
     {
        const flowIdResponse =  await  this.apiContext.get(SAAS_DASHBOARD_STAGING_URL+'/api/.ory/self-service/login/browser');
        const flowIdResponseJson = await flowIdResponse.json();
        console.log(flowIdResponseJson);
    }

}
module.exports = {APILogin};