const { expect } = require("@playwright/test");
const endpoint1 = '/inventory/master-products/';

class ChannelCategoryAPI {
    constructor(apiContext) {
        this.apiContext = apiContext
    }

    async getChannelCategoryAllChannels(cookies, channel) {
        const response = await this.apiContext.get(process.env.MARKETING_API_BASE_URL + endpoint1 + channel + '/category', {
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Cookie': cookies
            }
        });
        const apiResponse = await response.json();
        const jsonData = JSON.stringify(apiResponse);
        console.log(jsonData)
        return apiResponse;
    }

    async assertChannelCategoryPayload(response) {
        expect(typeof response.status_code).toEqual(typeof Number());
        expect(typeof response.message).toEqual(typeof String());

        const data = response.data.length;
        for (let a = 0; a < data; a++)  {
            expect(typeof response.data[a].id).toEqual(typeof Number());
            expect(typeof response.data[a].marketplace_category_id).toEqual(typeof Number());
            expect(typeof response.data[a].name).toEqual(typeof String());
            expect(typeof response.data[a].children).toEqual(typeof Object());

            const children = response.data[a].children;
            if (children !== null) {
                for (let b = 0; b < children.length; b++) {
                    expect(typeof response.data[a].children[b].id).toEqual(typeof Number());
                    expect(typeof response.data[a].children[b].marketplace_category_id).toEqual(typeof Number());
                    expect(typeof response.data[a].children[b].name).toEqual(typeof String());
                    expect(typeof response.data[a].children[b].children).toEqual(typeof Object());
                }
            }
        }
    }
}
module.exports = {ChannelCategoryAPI}
