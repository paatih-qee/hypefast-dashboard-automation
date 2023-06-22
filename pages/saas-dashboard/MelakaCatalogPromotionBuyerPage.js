const { expect } = require("@playwright/test");

class MelakaCatalogPromotionBuyerPage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    // Locators
    this.promotion_melaka_catalog_buyer_discount_info_text= '[data-testid="buyer-catalog-melaka-promotion__text__discount-info"]';
    this.promotion_melaka_catalog_buyer_see_discount_button= '[data-testid="buyer-catalog-melaka-promotion__button__see-discount"]';
    this.promotion_melaka_catalog_buyer_store_name_text= '[data-testid="buyer-catalog-melaka-promotion__text__store-name"]';
    this.promotion_melaka_catalog_buyer_catalog_name_text= '[data-testid="buyer-catalog-melaka-promotion__text__catalog-name"]';
    this.promotion_melaka_catalog_buyer_counter_total_product_text= '[data-testid="buyer-catalog-melaka-promotion__text__counter-product-total"]';
    this.promotion_melaka_catalog_buyer_minimum_order_info_text= '[data-testid="buyer-catalog-melaka-promotion__text__minimum-order-info"]';
    this.promotion_melaka_catalog_buyer_list_product_name_text= '[data-testid="buyer-catalog-melaka-promotion__text__list_product-name"]';
    this.promotion_melaka_catalog_buyer_list_product_price_text= '[data-testid="buyer-catalog-melaka-promotion__text__list_product-price"]';
    this.promotion_melaka_catalog_buyer_list_empty_stock_label_text= '[data-testid="buyer-catalog-melaka-promotion__text__list_empty-stock-label"]';
    this.promotion_melaka_catalog_buyer_list_almost_out_of_stock_label_text= '[data-testid="buyer-catalog-melaka-promotion__text__list_almost-out-of-stock-label"]';
    this.promotion_melaka_catalog_buyer_list_plus_button= '[data-testid="buyer-catalog-melaka-promotion__button__list_plus"]';
    this.promotion_melaka_catalog_buyer_list_minus_button= '[data-testid="buyer-catalog-melaka-promotion__button__list_minus"]';
    this.promotion_melaka_catalog_buyer_list_total_quantity_text= '[data-testid="buyer-catalog-melaka-promotion__text__total-quantity"]';
    this.promotion_melaka_catalog_buyer_list_counter_total_product_selected_text= '[data-testid="buyer-catalog-melaka-promotion__text__list-counter-total-product-selected"]';
    this.promotion_melaka_catalog_buyer_total_price_text= '[data-testid="buyer-catalog-melaka-promotion__text__total-price"]';
    this.promotion_melaka_catalog_buyer_checkout_button= '[data-testid="buyer-catalog-melaka-promotion__button__checkout"]';
    this.promotion_melaka_catalog_buyer_strike_price_text= '[data-testid="buyer-catalog-melaka-promotion__text__strike-price"]';
    this.promotion_melaka_catalog_buyer_image= '[data-testid="buyer-catalog-melaka-promotion__image__image-product"]';
}

async openCatalogPromotionBuyer(catalog_url) {
    console.log('Catalog url = '+catalog_url)
    await this.page.goto(catalog_url, {timeout:60000});
}

async validateDefaultCatalogBuyerPage(store_name, catalog_name, total_sku) {
    // Validate default header in buyer catalog page
    await this.validateHeaderCatalogBuyerPage(store_name, catalog_name, total_sku);
    // Validate quantity product in buyer catalog page
    await this.validateDefaultQuantityProductInBuyerCatalog();
    // Validate default footer in buyer catalog page
    await this.validateDefaultFooterCatalogBuyerPage();
}

async validateHeaderCatalogBuyerPage(store_name, catalog_name, total_sku) {
    // Assert store name on catalog buyer header
    // await expect(this.page.locator(this.promotion_melaka_catalog_buyer_store_name_text)).toHaveText(store_name); // Defect https://hypefast-it.atlassian.net/browse/SAAS-6460
    // Assert catalog name on catalog buyer header
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_catalog_name_text)).toHaveText(catalog_name);
    // Asssert total sku on catalog buyer header
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_counter_total_product_text)).toHaveText(total_sku+' produk');
    // Assert label minimum order info on catalog buyer header
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_minimum_order_info_text)).toHaveText('Pesan dengan kuantitas minimal 1 produk.');
}

async validateDefaultQuantityProductInBuyerCatalog() {
    // Get total product list in catalog buyer page
    await this.page.locator(this.promotion_melaka_catalog_buyer_list_total_quantity_text).first().waitFor();
    let productNumbers = await this.page.locator(this.promotion_melaka_catalog_buyer_list_total_quantity_text).count();
    for (let i = 0; i < productNumbers; i++)  {
        // Assert default quantity product in catalog buyer page
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_total_quantity_text).nth(i)).toHaveText('0');
        // Assert default "-" button is disable
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_minus_button)).toBeDisabled();
        // Assert default "+" button is enable
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_minus_button)).toBeEnabled();
    }
}

async validateDefaultFooterCatalogBuyerPage() {
    // Assert default total product selected counter product in catalog buyer page
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_counter_total_product_selected_text)).toHaveText('0');
    // Assert default total price order in catalog buyer page
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_total_price_text)).toHaveText('Rp 0');
    // Assert default checkout button is disable
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_checkout_button)).toBeDisabled();
}

async validateProductVariantListCatalogBuyerPage(...products) {
    // get product name in list in catalog buyer page
    let product_names = await this.getProductNameInBuyerCatalogList();
    let product_prices = await this.getProductPriceInBuyerCatalogList();
    // verify products
    for (let x = 0; x < products.length; x++)  {
        let index_product = product_names.indexOf(await products[x].product_name+' - '+products[x].product_name);
        let index_prices = product_prices.indexOf(await products[x].product_price);
        // Assert data product
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_product_name_text).nth(index_product)).toHaveText(await products[x].product_name+' - '+products[x].product_name);
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_product_price_text).nth(index_prices)).toHaveText(await products[x].product_price);
    }
}

async getProductNameInBuyerCatalogList() {
    let product_names = [];
    await this.page.locator(this.promotion_melaka_catalog_buyer_list_product_name_text).first().waitFor();
    let productNumbers = await this.page.locator(this.promotion_melaka_catalog_buyer_list_product_name_text).count();
    // get product name in catalog buyer page
    for (let i = 0; i < productNumbers; i++)  {
        product_names.push(await this.page.locator(this.promotion_melaka_catalog_buyer_list_product_name_text).nth(i).textContent());
    }
    return product_names
}

async getProductPriceInBuyerCatalogList() {
    let product_prices = [];
    await this.page.locator(this.promotion_melaka_catalog_buyer_list_product_price_text).first().waitFor();
    let productSkuNumbers = await this.page.locator(this.promotion_melaka_catalog_buyer_list_product_price_text).count();
    // get product price in catalog buyer page
    for (let i = 0; i < productSkuNumbers; i++)  {
        product_prices.push(await this.page.locator(this.promotion_melaka_catalog_buyer_list_product_price_text).nth(i).textContent());
    }
    return product_prices
}

async validateEmptyStockLabelInCatalogBuyerPage() {
    // Assert label empty stock
    await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_list_empty_stock_label_text);
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_empty_stock_label_text)).toHaveText('Stok Habis');
}

async validateAlmostEmptyStockLabelInCatalogBuyerPage() {
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_almost_out_of_stock_label_text)).toHaveText('Hampir Habis!');
}

async addQuantityProductUntilSameWithTotalProduct(qty) {
    // Input quantity as total stock product
    for (let i = 0; i <= qty; i++)  {
        await this.page.click(this.promotion_melaka_catalog_buyer_list_plus_button);
    } 
    // Assert "+" button become disable
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_plus_button)).toBeDisabled();
    // Assert "-" button become enable
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_minus_button)).toBeEnabled();
    // Assert checkout button will enable when buyer add qty product more than 1
    await this.validateCheckoutButtonIsEnable(qty);
}

async decreaseQuantityProductUntilTotalProductIsEmpty(qty) {
    // Input quantity as total stock product
    for (let i = 0; i <= qty; i++)  {
        await this.page.click(this.promotion_melaka_catalog_buyer_list_minus_button);
    } 
    // Assert "+" button become enable
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_plus_button)).toBeEnabled();
    // Assert "-" button become disable
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_minus_button)).toBeDisabled();
    // Assert checkout button will disable when buyer add qty equal 0
    await this.validateCheckoutButtonIsDisable(qty);
}

async validateCheckoutButtonIsEnable(qty) {
    // Assert total product selected
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_counter_total_product_selected_text)).toHaveText(qty);
    if (qty > 0 ) {
        // Assert default checkout button is enable
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_checkout_button)).toBeEnabled();
    }
}

async validateCheckoutButtonIsDisable(qty) {
    // Assert total product selected
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_counter_total_product_selected_text)).toHaveText(qty);
    if (qty === 0 ) {
        // Assert default checkout button is disable
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_checkout_button)).toBeDisabled();
    }
}

async chooseQuantityProductNoVariant(...products) {
    // get product name in list in catalog buyer page
    let product_names = await this.getProductNameInBuyerCatalogList();
    // verify products
    for (let x = 0; x < products.length; x++)  {
        let index_product = product_names.indexOf(await products[x].product_name+' - '+products[x].product_name);
        // Assert data product
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_product_name_text).nth(index_product)).toHaveText(await products[x].product_name+' - '+products[x].product_name);
        // Choosee quantity product
        for (let y = 0; y < await products[x].quantity; y++) {
            // console.log(await products[x].quantity)
            await this.page.locator(this.promotion_melaka_catalog_buyer_list_plus_button).nth(index_product).click();
        }
        // Assert total quantity after add quantity
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_total_quantity_text).nth(index_product)).toHaveText(await products[x].quantity);
    }
}

async chooseQuantityProductWithVariant(...products) {
    // get product name in list in catalog buyer page
    let product_names = await this.getProductNameInBuyerCatalogList();
    // verify products
    for (let x = 0; x < products.length; x++)  {
        let index_product = product_names.indexOf(await products[x].product_name+' - '+products[x].product_variant);
        // Assert data product
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_product_name_text).nth(index_product)).toHaveText(await products[x].product_name+' - '+products[x].product_variant);
        // Choosee quantity product
        for (let y = 0; y < await products[x].quantity; y++) {
            // console.log(await products[x].quantity)
            await this.page.locator(this.promotion_melaka_catalog_buyer_list_plus_button).nth(index_product).click();
        }
        // Assert total quantity after add quantity
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_total_quantity_text).nth(index_product)).toHaveText(await products[x].quantity);
    }
}

async validateTotalOrderPrice(...products) {
    var total_product_prices_x_qty = 0
    var product_prices_x_qty = [];

    for (let i = 0; i < products.length; i++)  {
        // Get product price
        var product_price_str = products[i].product_price.replace('Rp', '');
        var product_price_int = product_price_str.replace(/[^\w\s]/gi, '');
        // Get product quantity
        var product_total_int = products[i].quantity
        // Get the total of product price after multiplying the quantity
        product_prices_x_qty.push(parseInt(product_price_int * product_total_int));
    }

    // Get total order price
    for(var z = 0; z < product_prices_x_qty.length; z++){
        total_product_prices_x_qty += parseInt(product_prices_x_qty[z]);
    }

    // Get total order in footer catalog buyer
    var get_total_order_str = await this.page.textContent(this.promotion_melaka_catalog_buyer_total_price_text);
    var get_total_order_str = get_total_order_str.replace('Rp', '')
    // var get_total_order_str = await this.page.locator((this.promotion_melaka_catalog_buyer_total_price_text).textContent().replace('Rp', ''));
    var get_total_order_int = get_total_order_str.replace(/[^\w\s]/gi, '');
    // Compare the total of product price after multiplying the quantity and total order in buyer footer catalog
    if (total_product_prices_x_qty != get_total_order_int) {
        throw "Total calculation product price and quantity ("+total_product_prices_x_qty+") not match with total order in footer buyer catalog ("+get_total_order_int+")";
    }
}

async clickCheckoutButton() {
    await this.page.click(this.promotion_melaka_catalog_buyer_checkout_button);
}

async verifyProductNameWithVariantInProductListCatalogBuyerPage(...products) {
    // get product name in list
    let product_names = await this.getProductNameInBuyerCatalogList();
    let product_prices = await this.getProductPriceInBuyerCatalogList();
    // verify products
    for (let x = 0; x < products.length; x++)  {
        let index_product_name = product_names.indexOf(await products[x].product_name+' - '+products[x].product_variant);
        let index_product_prices = product_prices.indexOf(await products[x].product_price);
        // Assert data product
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_product_name_text).nth(index_product_name)).toHaveText(await products[x].product_name+' - '+products[x].product_variant);
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_product_price_text).nth(index_product_prices)).toHaveText(await products[x].product_price);
    }
}
    
}
module.exports = {MelakaCatalogPromotionBuyerPage};
