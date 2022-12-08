const { expect } = require("@playwright/test");
const { fs } = require("fs");
const { path } = require("path");

class AdminEventManagementAPI
{

constructor(apiContext)
{
    this.apiContext = apiContext;
}

async getEventsLists(cookies,status){
    let endpoint = '/api/v1/events?page=1&status='+status;
    let response = await this.apiContext.get(process.env.MARKETING_API_BASE_URL + endpoint, {
        headers: {
            'Content-type':'application/json',
            'Accept':'application/json',
            'Cookie':cookies
        }
    });
    let body = JSON.parse(await response.text());
    console.log('status: '+ response.status());
    console.log('response: '+ body);

    // assertion
    expect(response.status()).toBe(200);
    return body;
}

async getEventsDetailsLists(cookies,id){
    let endpoint = 'api/v1/events/'+id;
    let response = await this.apiContext.get(process.env.MARKETING_API_BASE_URL + endpoint, {
        headers: {
            'Content-type':'application/json',
            'Accept':'application/json',
            'Cookie':cookies
        }
    });
    let body = JSON.parse(await response.text());
    console.log('status: '+ response.status());
    console.log('response: '+ body);

    // assertion
    expect(response.status()).toBe(200);
    return body;
}

async getEventsParticipants(cookies){
    let endpoint = '/TBC';
    let response = await this.apiContext.get(process.env.MARKETING_API_BASE_URL + endpoint, {
        headers: {
            'Content-type':'application/json',
            'Accept':'application/json',
            'Cookie':cookies
        }
    });
    let body = JSON.parse(await response.text());
    console.log('status: '+ response.status());
    console.log('response: '+ body);

    // assertion
    expect(response.status()).toBe(200);
    return body;
}

async updateEventsStatustoInactive(cookies,id){
    let endpoint = '/api/v1/events'+id;
    let file = path.resolve('/utils/source-files/','banner.png');
    let image = fs.readFileSync(file);
    let response = await this.apiContext.post(process.env.MARKETING_API_BASE_URL + endpoint, {
        headers: {
            'Content-type':'multipart/form-data',
            'Accept':'application/json',
            'Cookie':cookies
        },
        multipart: {
            file: {
                name: file,
                mimeType: 'image/png',
                buffer: image,
            },
            status: "inactive"
        }
    });

    const body = JSON.parse(await response.text());
    console.log('status: '+ response.status());
    console.log('response: '+ body);

    expect(response.status()).toBe(201);
}

async createNewEvents(cookies, data_events){
    let endpoint = '/api/v1/events';
    let file = path.resolve('/utils/source-files/','banner.png');
    let image = fs.readFileSync(file);
    let response = await this.apiContext.post(process.env.MARKETING_API_BASE_URL + endpoint, {
        headers: {
            'Content-type':'multipart/form-data',
            'Accept':'application/json',
            'Cookie':cookies
        },
        multipart: {
            file: {
                name: file,
                mimeType: 'image/png',
                buffer: image,
            },
            title: data_events.title,
            description: data_events.description,
            location: data_events.location,
            link: data_events.link,
            start_time: data_events.start_time,
            end_time: data_events.end_time,
            type: data_events.type,
            status: "active"
        }
    });

    const body = JSON.parse(await response.text());
    console.log('status: '+ response.status());
    console.log('response: '+ body);

    expect(response.status()).toBe(201);
}

}
module.exports = {AdminEventManagementAPI};