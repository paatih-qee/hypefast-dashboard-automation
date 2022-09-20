class SaasAPIBase
{

    constructor(apiContext)
    {
        this.apiContext = apiContext;
    }

    async loginViaAPI(email,password){
        let response
        // step 1 - get login flow id and csrf token
        const getFlowId = await this.apiContext.get(process.env.ORY_API_BASE_URL+'/api/.ory/self-service/login/browser',{
            headers: {
                'Content-type':'application/json',
                'Accept':'application/json'
            }
        });
        response = await getFlowId.json();
        let flow_id = response.id;
        let csrf_token = response.ui.nodes[0].attributes.value;
        console.log('flow_id : ' + flow_id);
        console.log('csrf_token : ' + csrf_token);

        // step 2 - get login session & cookies
        const login = await this.apiContext.post(process.env.ORY_API_BASE_URL+'/api/.ory/self-service/login?flow='+flow_id,{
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
        let response_header = await login.headersArray();
        let cookies = response_header[7].value;
        console.log('cookies : ' + cookies);
        return cookies;
    }

}
module.exports = {SaasAPIBase};