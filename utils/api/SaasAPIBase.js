const { expect } = require("@playwright/test");

class SaasAPIBase
{

constructor(apiContext)
{
    this.apiContext = apiContext;
}

async loginViaAPI(email,password){
    let response
    // step 1 - get login flow id and csrf token
    const getFlowId = await this.apiContext.get(process.env.ORY_API_BASE_URL+'/self-service/login/browser',{
        headers: {
            'Content-type':'application/json',
            'Accept':'application/json'
        }
    });
    response = await getFlowId.json();
    expect(getFlowId.ok()).toBeTruthy();

    let flow_id = response.id;
    let csrf_token = response.ui.nodes[0].attributes.value;

    // step 2 - get login session & cookies
    const login = await this.apiContext.post(process.env.ORY_API_BASE_URL+'/self-service/login?flow='+flow_id,{
        headers: {
            'Content-type':'application/json',
            'Accept':'application/json'
        },
        data: {
            'identifier': email,
            'csrf_token': csrf_token,
            "password": password,
            "method": "password"
        }
    });
    response = await login.json();
    expect(login.ok()).toBeTruthy();

    let response_header = await login.headersArray();
    let cookies = response_header[7].value;
    console.log('cookies : ' + cookies);
    return cookies;
}

}
module.exports = {SaasAPIBase};