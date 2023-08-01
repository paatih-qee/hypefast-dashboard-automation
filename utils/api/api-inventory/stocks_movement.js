const { expect } = require("@playwright/test")
const {MasterProductsAPI} = require("./master_products");
const endpoint = '/inventory/master-products/stocks/movement?'
let channels = []
let map = new Map();

class StocksMovementAPI {
    constructor(apiContext) {
        this.apiContext = apiContext
    }

    async createStockInOneProductAllChannels(cookies, product_id, quantity, price){
        let response = await this.apiContext.post(process.env.MARKETING_API_BASE_URL + endpoint, {
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Cookie': cookies
            },
            data:
                { "channels" :
                        [
                            {
                            "channel_name": "Toko Akun",
                            "channel_type": "offline",
                            },
                            {
                            "channel_name": "tokopedia",
                            "channel_type": "online",
                            },
                            {
                            "channel_name": "shopee",
                            "channel_type": "online",
                            },
                            // { still on development
                            // "channel_name": "tiktok",
                            // "channel_type": "online",
                            // }
                        ],
                    "description": "",
                    "items":
                        [
                            {
                                "master_product_variant_id": product_id,
                                "stock_movement_qty": quantity,
                                "price": price
                            }
                        ],
                    "stock_movement_type" : "purchase",
                    "stock_movement_time" : await this.getCurrentDateTime()
            }
        });

        expect(response.status()).toEqual(201);

        const apiResponse = await response.json();
        const jsonData = JSON.stringify(apiResponse);

        console.log('URL: '+ process.env.MARKETING_API_BASE_URL + endpoint);
        console.log('response: '+ JSON.stringify(apiResponse));

        return quantity;
    }

    async createStockInOneProductTiktokChannel(cookies, product_id, quantity, price){
        let response = await this.apiContext.post(process.env.MARKETING_API_BASE_URL + endpoint, {
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Cookie': cookies
            },
            data:
                { "channels" :
                        [
                            {
                                "channel_name": "Toko Akun",
                                "channel_type": "offline",
                            },
                            {
                                "channel_name": "tiktok",
                                "channel_type": "online",
                            }
                        ],
                    "description": "",
                    "items":
                        [
                            {
                                "master_product_variant_id": product_id,
                                "stock_movement_qty": quantity,
                                "price": price
                            }
                        ],
                    "stock_movement_type" : "purchase",
                    "stock_movement_time" : await this.getCurrentDateTime()
                }
        });

        expect(response.status()).toEqual(201);

        const apiResponse = await response.json();
        const jsonData = JSON.stringify(apiResponse);

        console.log('URL: '+ process.env.MARKETING_API_BASE_URL + endpoint);
        console.log('response: '+ JSON.stringify(apiResponse));
    }

    async createStockInMultiProductAllChannels(cookies, product_id1, product_id2, quantity, price){
        let response = await this.apiContext.post(process.env.MARKETING_API_BASE_URL + endpoint, {
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Cookie': cookies
            },
            data:
                { "channels" :
                        [
                            {
                                "channel_name": "Toko Akun",
                                "channel_type": "offline",
                            },
                            {
                                "channel_name": "tokopedia",
                                "channel_type": "online",
                            },
                            {
                                "channel_name": "shopee",
                                "channel_type": "online",
                            },
                            // { still on development
                            // "channel_name": "tiktok",
                            // "channel_type": "online",
                            // }
                        ],
                    "description": "",
                    "items":
                        [
                            {
                                "master_product_variant_id": product_id1,
                                "stock_movement_qty": quantity,
                                "price": price
                            },
                            {
                                "master_product_variant_id": product_id2,
                                "stock_movement_qty": quantity,
                                "price": price
                            }
                        ],
                    "stock_movement_type" : "purchase",
                    "stock_movement_time" : await this.getCurrentDateTime()
                }
        });

        expect(response.status()).toEqual(201);

        const apiResponse = await response.json();
        const jsonData = JSON.stringify(apiResponse);

        console.log('URL: '+ process.env.MARKETING_API_BASE_URL + endpoint);
        console.log('response: '+ JSON.stringify(apiResponse));
    }

    async getCurrentDateTime() {
        // Get the current date and time
        const currentDate = new Date();

        // Format the date to match the desired format
        const year = currentDate.getFullYear();
        const month = String(currentDate.getMonth() + 1).padStart(2, '0');
        const day = String(currentDate.getDate()).padStart(2, '0');
        const hours = String(currentDate.getHours()).padStart(2, '0');
        const minutes = String(currentDate.getMinutes()).padStart(2, '0');
        const seconds = String(currentDate.getSeconds()).padStart(2, '0');
        const timezoneOffset = currentDate.getTimezoneOffset();
        const timezoneHours = Math.floor(Math.abs(timezoneOffset / 60)).toString().padStart(2, '0');
        const timezoneMinutes = (Math.abs(timezoneOffset) % 60).toString().padStart(2, '0');
        const timezoneSign = timezoneOffset >= 0 ? '-' : '+';
        const timezone = `${timezoneSign}${timezoneHours}:${timezoneMinutes}`;

        // Create the formatted date and time string
        const formattedDateTime = `${year}-${month}-${day}T${hours}:${minutes}:${seconds}${timezone}`;
        return(formattedDateTime); // Output the formatted date and time
    }
}
module.exports = {StocksMovementAPI}
