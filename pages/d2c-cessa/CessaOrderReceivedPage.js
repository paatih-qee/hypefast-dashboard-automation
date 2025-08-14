const { expect } = require("@playwright/test");

class CessaOrderReceivedPage{

    constructor(page){
        this.page = page;
        
        this.success_notification_snacbar = '[class="woocommerce-notice woocommerce-notice--success woocommerce-thankyou-order-received"]'
        this.order_number = '[class="woocommerce-order-overview__order order"]'
        this.transaction_date = '[class="woocommerce-order-overview__date date"]'
        this.order_total = '[class="woocommerce-order-overview__total total"]'
    }

    async userClickSearchIcon() {
        console.log(`------------------------------------`);
        console.log(`User Click Search Icon`);      
        console.log(`------------------------------------`);
        // Click on the search icon
        await this.page.locator(this.search_icon).nth(0).click();
        //await this.page.waitForLoadState('networkidle'); 
        console.log(`Search icon clicked`);
    }
}

module.exports = {CessaOrderReceivedPage};