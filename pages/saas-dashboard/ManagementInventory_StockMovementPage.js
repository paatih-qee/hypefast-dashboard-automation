const { expect } = require("@playwright/test");

class ManagementInventoryStockMovementPage{

constructor(page){
    this.page = page;
    this.stock_movement_title = '[data-testid="inventory-stock-movement__text__title"]';
    this.stock_movement_subtitle = '[data-testid="inventory-stock-movement__text__subtitle"]';
    this.add_stock_movement = '[data-testid="inventory-stock-movement__button__add-stock-movement"]';
    this.all_stock_movement_filter = '[data-testid="inventory-stock-movement__text__all-filter"]';
    this.stock_in_stock_movement_filter = '[data-testid="inventory-stock-movement__text__stock-in-filter"]';
    this.stock_out_stock_movement_filter = '[data-testid="inventory-stock-movement__text__stock-out-filter"]';
    this.all_stock_in_stock_movement_filter = '[data-testid="inventory-stock-movement__text__all-stock-in-filter"]';
    this.purchasing_stock_in_stock_movement_filter = '[data-testid="inventory-stock-movement__text__purchasing-stock-in-filter"]';
    this.returning_stock_in_stock_movement_filter = '[data-testid="inventory-stock-movement__text__returning-stock-in-filter"]';
    this.all_stock_out_stock_movement_filter = '[data-testid="inventory-stock-movement__text__all-stock-out-filter"]';
    this.selling_stock_out_stock_movement_filter = '[data-testid="inventory-stock-movement__text__selling-stock-out-filter"]';
    this.damage_and_lost_stock_out_stock_movement_filter = '[data-testid="inventory-stock-movement__text__damage-and-lost-stock-out-filter"]';
    // movement list
    this.stock_type_movement_list = '[data-testid="inventory-stock-movement__text__stock-type"]';
    this.stock_category_movement_list = '[data-testid="inventory-stock-movement__text__stock-category"]';
    this.activity_date_movement_list = '[data-testid="inventory-stock-movement__text__activity-date"]';
    this.total_product_movement_list = '[data-testid="inventory-stock-movement__text__total-product"]';
    this.see_detail_movement_list = '[data-testid="inventory-stock-movement__text-link__see-detail"]';
    this.channel_movement_list = '[data-testid="inventory-stock-movement__text__channel"]';
    this.movement_id_movement_list = '[data-testid="inventory-stock-movement__text__movement-id]';
    // product level
    this.product_name_movement_list = '[data-testid="inventory-stock-movement__text__product-name"]';
    this.product_sku_movement_list = '[data-testid="inventory-stock-movement__text__product-sku"]';
    this.saving_notes_movement_list = '[data-testid="inventory-stock-movement__text__saving-notes"]';
    this.total_stock_in_movement_list = '[data-testid="inventory-stock-movement__text__total-stock-in"]';
    this.total_stock_out_movement_list = '[data-testid="inventory-stock-movement__text__total-stock-out"]';
    this.selling_price_movement_list = '[data-testid="inventory-stock-movement__text__selling-price"]';
    this.total_selling_price_movement_list = '[data-testid="inventory-stock-movement__text__total-selling-price"]';
    this.purchasing_price_movement_list = '[data-testid="inventory-stock-movement__text__purchasing-price"]';
    this.total_purchasing_price_movement_list = '[data-testid="inventory-stock-movement__text__total-purchasing-price"]';
    this.expand_another_product_movement_list = '[data-testid="inventory-stock-movement__text__expand-another-product"]';
    // variant level
    this.available_variant_movement_list = '[data-testid="inventory-stock-movement__text__available-variant"]';
    this.variant_name_movement_list = '[data-testid="inventory-stock-movement__text__variant-name"]';
    this.variant_sku_movement_list = '[data-testid="inventory-stock-movement__text__variant-sku"]';
    this.variant_total_stock_in_movement_list = '[data-testid="inventory-stock-movement__text__variant-total-stock-in"]';
    this.variant_total_stock_out_movement_list = '[data-testid="inventory-stock-movement__text__variant-total-stock-out"]';
    this.variant_selling_price_movement_list = '[data-testid="inventory-stock-movement__text__variant-selling-price"]';
    this.variant_total_selling_price_movement_list = '[data-testid="inventory-stock-movement__text__variant-total-selling-price"]';
    this.variant_purchasing_price_movement_list = '[data-testid="inventory-stock-movement__text__variant-purchasing-price"]';
    this.variant_total_purchasing_price_movement_list = '[data-testid="inventory-stock-movement__text__variant-total-purchasing-price"]';

}


}

module.exports = {ManagementInventoryStockMovementPage}