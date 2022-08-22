class SaasAPIBase
{

    constructor(apiContext)
    {
        this.apiContext = apiContext;
        this.credential = this.credential;
    }

    async getFlowId(){
        const response = await request.get(process.env.ORY_API_BASE_URL+'/self-service/login/api',{
            headers: {
                'Content-type': 'application/json'
            }
        });
        response = await response.json();
        flow_id = response.id;
        return flow_id;
    }

    async submitLogin(credential){
        let flow_id;
        flow_id = await this.getFlowId();
        const response = await request.get(process.env.ORY_API_BASE_URL+'/self-service/login?flow='+flow_id,{
            data: credential,
            headers: {
                'Content-type': 'application/json'
            },
        });
        response = await response.json();
        session_id = response.session.id
        console.log(session_id)
    }

}
module.exports = {SaasAPIBase};