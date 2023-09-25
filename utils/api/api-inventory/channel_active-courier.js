const { expect } = require("@playwright/test");
const endpoint1 = '/inventory/master-products/';

class ChannelActiveCourierAPI {
    constructor(apiContext) {
        this.apiContext = apiContext
    }

    async getChannelActiveCourierAllChannels(cookies, channel) {
        const response = await this.apiContext.get(process.env.MARKETING_API_BASE_URL + endpoint1 + channel + '/active-courier', {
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

    async assertChannelActiveCourierPayload(response) {
        expect(typeof response.status_code).toEqual(typeof Number());
        expect(typeof response.message).toEqual(typeof String());

        if (response.message !== 'cannot found active shop connection') {
            const total_courier = response.data.length;
            for (let a = 0; a < total_courier; a++)  {
                expect(typeof response.data[a].marketplace_courier_id).toEqual(typeof Number());
                expect(typeof response.data[a].marketplace_courier_name).toEqual(typeof String());
                expect(typeof response.data[a].marketplace_courier_icon).toEqual(typeof String());

                if (response.data[a].marketplace_courier_options !== null) {
                    const courier_options = response.data[a].marketplace_courier_options.length
                    for (let b = 0; b < courier_options; b++) {
                        expect(typeof response.data[a].marketplace_courier_options[b].id).toEqual(typeof Number());
                        expect(typeof response.data[a].marketplace_courier_options[b].name).toEqual(typeof String());
                    }
                }
            }
        }
    }
}
module.exports = {ChannelActiveCourierAPI}
