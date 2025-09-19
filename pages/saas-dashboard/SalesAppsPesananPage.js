const { expect } = require("@playwright/test");

class salesAppsPesananPage{
    constructor(page){
        this.page = page;
        this.env = process.env.ENV;
        this.url = process.env[this.env+'_SAAS_DASHBOARD_URL'];

        this.order_list_card = '[data-testid="sales-app__order-card"]';
        this.order_id_in_list = '[data-testid="sales-app__order-card__text__order-id"]';
        this.order_status_in_list = '[data-testid="sales-app__order-card__text__order-status"]';
        this.approve_button = '[data-testid="sales-app__order-card__button__approve"]';
        this.reject_button = '[data-testid="sales-app__order-card__button__reject"]';
        this.order_detail_modal = '[data-testid="order-detail-modal"]';
        this.order_id_in_detail = '[data-testid="order__detail__id"]';
        this.order_status_in_detail = '[data-testid="order__detail__status"]';
        this.lihat_detail_button = '[data-testid="orders__button__view-details"]';
    }

    async validateOrderNoNeedApprovalInList(OrderData) {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP validateOrderNoNeedApprovalInList-----");
        console.log("=========================================");

        await this.page.waitForSelector(this.order_list_card, { state: 'visible' });
        const order_id = await this.page.textContent(this.order_id_in_list + '>> nth=0');
        console.log("Order ID in list: " + order_id);
        expect(order_id).toEqual(OrderData.Order_id);
        const order_status = await this.page.textContent(this.order_status_in_list + '>> nth=0');
        console.log("Order Status in list: " + order_status);
        expect(order_status).toEqual('Diproses');

        await expect(this.page.locator(this.approve_button + '>> nth=0')).not.toBeVisible();
        await expect(this.page.locator(this.reject_button + '>> nth=0')).not.toBeVisible();
        console.log("Order tidak perlu persetujuan, approve & reject button tidak ditampilkan");
    }

    async validateOrderNoNeedApprovalInDetail(OrderData) {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP validateOrderNoNeedApprovalInDetail-----");
        console.log("=========================================");

        await this.page.waitForSelector(this.order_detail_modal, { state: 'visible' });
        const order_id = await this.page.textContent(this.order_id_in_detail + '>> nth=0');
        console.log("Order ID in detail: " + order_id);
        expect(order_id).toEqual(OrderData.Order_id);
        const order_status = await this.page.textContent(this.order_status_in_detail + '>> nth=0');
        console.log("Order Status in detail: " + order_status);
        expect(order_status).toEqual('Diproses');

        expect(this.page.locator(this.approve_button + '>> nth=0')).not.toBeVisible();
        expect(this.page.locator(this.reject_button + '>> nth=0')).not.toBeVisible();
        console.log("Order tidak perlu persetujuan, approve & reject button tidak ditampilkan");
    }

    userClickLihatDetailButton() {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userClickLihatDetailButton-----");
        console.log("=========================================");

        this.page.click(this.lihat_detail_button + '>> nth=0', { timeout: 10000 });
    }
}

module.exports = { salesAppsPesananPage };
