const { expect } = require("@playwright/test");
let channels = [];

class AllocationAPI {
    channel_name;
    constructor(apiContext) {
        this.apiContext = apiContext
    }

    async getChannelTypeAllocationPriority(cookies) {
        const endpoint = '/inventory/master-products/stocks/allocation?channel=online,offline';
        const response = await this.apiContext.get(process.env.MARKETING_API_BASE_URL + endpoint, {
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Cookie': cookies
            }
        });
        let apiResponse = await response.json();

        console.log('status: '+ response.status());
        console.log('response: ' + JSON.stringify(apiResponse))

        expect(response.status()).toEqual(200);
        return apiResponse
    }

    async assertActiveChannelMarketplaceIsTrue(apiResponse, ...marketplace){
        channels = await this.channelOrders(apiResponse)
        switch (marketplace.toString().toLowerCase()) {
            case 'offline store':
                await expect(apiResponse.data[await this.getChannelIndex(channels, 'offline store')].channel_name).toContain('Toko')
                break
            case 'tokopedia':
                await expect(apiResponse.data[await this.getChannelIndex(channels, 'tokopedia')].channel_name).toEqual('tokopedia')
                break
            case 'shopee':
                await expect(apiResponse.data[await this.getChannelIndex(channels, 'shopee')].channel_name).toEqual('shopee')
                break
            case 'tiktok':
                await expect(apiResponse.data[await this.getChannelIndex(channels, 'tiktok')].channel_name).toEqual('tiktok')
                break
        }
    }

    async assertActiveChannelMarketplaceIsFalse(apiResponse, ...marketplace){
        channels = await this.channelOrders(apiResponse)
        switch (marketplace.toString().toLowerCase()) {
            case 'offline store':
                await expect(apiResponse.data[await this.getChannelIndex(channels, 'offline store')].channel_name).toBeFalsy()
                break
            case 'tokopedia':
                await expect(apiResponse.data[await this.getChannelIndex(channels, 'tokopedia')].channel_name).toBeFalsy()
                break
            case 'shopee':
                await expect(apiResponse.data[await this.getChannelIndex(channels, 'shopee')].channel_name).toBeFalsy()
                break
            case 'tiktok':
                await expect(apiResponse.data[await this.getChannelIndex(channels, 'tiktok')].channel_name).toBeFalsy()
                break
        }
    }

    async channelOrders(apiResponse) {
        let data_length = apiResponse.data.length - 1

        for (let a= 0; a <= data_length; a++) {
            let channel = apiResponse.data[data_length].channel_name

            // To handle Toko Offline or Offline Store
            if (apiResponse.data[data_length].channel_name.includes('Toko')) {
                channel = 'Toko'
            }

            channels.push(channel)
        }
        return channels
    }

    async getChannelIndex(channels, channel) {
        switch (channel.toLowerCase()) {
            case 'offline store':
                return channels.indexOf('Toko')
            case 'tokopedia':
                return channels.indexOf('tokopedia')
            case 'shopee':
                return channels.indexOf('shopee')
            case 'tiktok':
                return channels.indexOf('tiktok')
        }
    }

    async updateStockAllocation(cookies, channel_id, is_priority_channel, stock_allocation_percentage){
        const endpoint = '/inventory/master-products/stocks/allocation'
        let response = await this.apiContext.put(process.env.MARKETING_API_BASE_URL + endpoint, {
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Cookie': cookies
            },
            data:
                [{
                    "channel_id": channel_id,
                    "is_priority_channel": is_priority_channel,
                    "stock_allocation_percentage": stock_allocation_percentage
                }]
        });

        expect(response.status()).toEqual(200);
        const apiResponse = await response.json();

        console.log('URL: '+ process.env.MARKETING_API_BASE_URL + endpoint);
        console.log('response: '+ JSON.stringify(apiResponse));
        return apiResponse;
    }

    async assertUpdateStockAllocation(response) {
        expect(response.status_code).toEqual(200);
        expect(response.message).toEqual('Success Update Stock Allocation List!');
    }
}
module.exports = {AllocationAPI}
