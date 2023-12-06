const { expect } = require("@playwright/test");

class MelakaCatalogPromotionBuyerPage {

constructor(page) {
    this.page = page;
    this.env = process.env.ENV;
    // Locators
    this.melaka_catalog_logo = 'header img'
    this.promotion_melaka_catalog_buyer_discount_info_text= '[data-testid="__text__discount-info"]';
    this.promotion_melaka_catalog_buyer_see_discount_button= '[data-testid="__button__see-discount"]';
    this.promotion_melaka_catalog_buyer_store_name_text= '[data-testid="__text__store-name"]';
    this.promotion_melaka_catalog_buyer_catalog_name_text= '[data-testid="__text__catalog-name"]';
    this.promotion_melaka_catalog_buyer_counter_total_product_text= '[data-testid="__text__counter-product-total"]';
    this.promotion_melaka_catalog_buyer_minimum_order_info_text= '[data-testid="__text__minimum-order-info"]';
    this.promotion_melaka_catalog_buyer_list_product_name_text= '[data-testid="__text__list_product-name"]';
    this.promotion_melaka_catalog_buyer_list_product_sku_text= '[data-testid="__text__list_product-sku"]';
    this.promotion_melaka_catalog_buyer_list_product_price_text= '[data-testid="__text__list_product-price"]';
    this.promotion_melaka_catalog_buyer_list_empty_stock_label_text= '[data-testid="__text__list_empty-stock-label"]';
    this.promotion_melaka_catalog_buyer_list_almost_out_of_stock_label_text= '[data-testid="__text__list_almost-out-of-stock-label"]';
    this.promotion_melaka_catalog_buyer_list_plus_button= '[data-testid="buyer-catalog-melaka-promotion__button__list_plus"]:visible';
    this.promotion_melaka_catalog_buyer_list_minus_button= '[data-testid="buyer-catalog-melaka-promotion__button__list_minus"]:visible';
    this.promotion_melaka_catalog_buyer_list_total_quantity_text= '[data-testid="__text__total-quantity"]';
    this.promotion_melaka_catalog_buyer_list_counter_total_product_selected_text= '[data-testid="__text__list-counter-total-product-selected"]';
    this.promotion_melaka_catalog_buyer_total_price_text= '[data-testid="__text__total-price"]';
    this.promotion_melaka_catalog_buyer_checkout_button= '[data-testid="__button__checkout"]';
    this.promotion_melaka_catalog_buyer_strike_price_text= '[data-testid="__text__strike-price"]';
    this.promotion_melaka_catalog_buyer_image= '[data-testid="__image__image-product"]';
    this.promotion_melaka_catalog_buyer_page_not_found ='text="This page could not be found.';
    this.promotion_melaka_catalog_buyer_discount_popup_title = '[data-testid="catalog-melaka-promotion_buyer_checkout__title"]';
    this.promotion_melaka_catalog_buyer_discount_popup_list_title = '[data-testid="catalog-melaka-promotion_buyer_checkout__text__discount-list-title"]';
    this.promotion_melaka_catalog_buyer_discount_popup_list_description = '[data-testid="catalog-melaka-promotion_buyer_checkout__text__discount-list-description"]';
    this.promotion_melaka_catalog_buyer_discount_popup_close_button = '[data-testid="catalog-melaka-promotion_buyer_checkout__button__discount-close"]';
    this.promotion_melaka_catalog_buyer_page_not_found_title = '[data-testid="landing__text__404-title"]';
    this.promotion_melaka_catalog_buyer_page_not_found_description = '[data-testid="landing__text__404-description"]';
    this.promotion_melaka_catalog_buyer_add_remove_qty = 'div.flex.items-center.gap-1 button.text-disabled';
    this.promotion_melaka_catalog_buyer_search_bar = '[data-testid="catalog-melaka-promotion_buyer__searchbar"]';
    this.promotion_melaka_catalog_buyer_search_no_result = '[data-testid="catalog-melaka-promotion_buyer__search__noresult"]';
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
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_store_name_text)).toHaveText(store_name.toUpperCase());
    // Assert catalog name on catalog buyer header
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_catalog_name_text)).toHaveText(catalog_name);
    // Asssert total sku on catalog buyer header
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_counter_total_product_text)).toHaveText(total_sku+' produk');
    // Assert label minimum order info on catalog buyer header
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_minimum_order_info_text)).toHaveText('Pesan dengan kuantitas minimal 1 produk.');
}

async validateLogoIsExist(){
    // Assert catalog logo
    await expect(this.page.locator(this.melaka_catalog_logo)).toBeVisible();
}

async validateDefaultQuantityProductInBuyerCatalog() {
    // Get total product list in catalog buyer page
    await this.page.locator(this.promotion_melaka_catalog_buyer_list_total_quantity_text).first().waitFor();
    let productNumbers = await this.page.locator(this.promotion_melaka_catalog_buyer_list_total_quantity_text).count();
    for (let i = 0; i < productNumbers; i++)  {
        // Assert default quantity product in catalog buyer page
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_total_quantity_text).nth(i)).toHaveText('0');
        // Assert default "-" button is disable
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_add_remove_qty).nth(0)).toBeDisabled();
        // Assert default "+" button is enable
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_add_remove_qty).nth(1)).toBeEnabled();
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
    for (let i = 0; i < qty; i++)  {
        await this.page.click(this.promotion_melaka_catalog_buyer_list_plus_button);
    }
    await this.page.waitForTimeout(5000);
    // Assert "+" button become disable
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_plus_button)).toBeDisabled();
    // Assert "-" button become enable
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_minus_button)).toBeEnabled();
}

async decreaseQuantityProductUntilTotalProductIsEmpty(qty) {
    // Input quantity as total stock product
    for (let i = 0; i < qty; i++)  {
        await this.page.click(this.promotion_melaka_catalog_buyer_list_minus_button);
    }
    // Assert "+" button become enable
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_plus_button)).toBeEnabled();
    // Assert "-" button become disable
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_minus_button)).toBeDisabled();
}

async validateCheckoutButtonIsEnable(qty) {
    // Assert total product selected
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_counter_total_product_selected_text)).toHaveText(qty.toString());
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
            await this.page.getByRole('button', { name: 'Add Quantity' }).nth(index_product).click();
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
    // verify products
    for (let x = 0; x < products.length; x++)  {
        let index_product_list = product_names.indexOf(await products[x].product_name+' - '+products[x].product_variant);
        // Assert data product
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_product_name_text).nth(index_product_list)).toHaveText(await products[x].product_name+' - '+products[x].product_variant);
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_product_price_text).nth(index_product_list)).toHaveText(await products[x].product_price);
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_list_product_sku_text).nth(index_product_list)).toHaveText('Kode SKU: ' + await products[x].product_sku);
    }
}

async validatePageNotFound() {
    // Assert catalog buyer page not found
    await this.page.locator(this.promotion_melaka_catalog_buyer_page_not_found).isVisible();
}

async validateDicountPopupOnCatalogBuyer(discount_method, discount_data) {
    // Validate discount info on catalog buyer header page
    await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_discount_info_text,{timeout:25000});
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_discount_info_text)).toHaveText('Wah, ada diskon nih untukmu!');
    // Click see discount button on catalog buyer header page
    await this.page.click(this.promotion_melaka_catalog_buyer_see_discount_button);
    // Assert title discount popup
    await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_discount_popup_title,{timeout:25000});
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_discount_popup_title)).toHaveText('Diskon');

    switch (discount_method){
        case ('Percentage'):
            for (let y = 0; y < discount_data.length; y++)  {
                // Assert info discount percentage
                await expect(this.page.locator(this.promotion_melaka_catalog_buyer_discount_popup_list_title+`>> nth=${y}`)).toHaveText('Diskon '+await discount_data[y].percentage+'%');
                // Assert info minimum purchase and maximum discount amount
                const minimum_purchase_value_int = await discount_data[y].max_discount_value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
                await expect(this.page.locator(this.promotion_melaka_catalog_buyer_discount_popup_list_description+`>> nth=${y}`)).toHaveText('Min. Belanja '+await discount_data[y].minimum_purchase+'Produk,maks. diskon Rp '+minimum_purchase_value_int);
            }
            break;
        case ('Fixed Amount'):
            for (let y = 0; y < discount_data.length; y++)  {
                // Assert info discount fix amount
                const minimum_fixed_amount_value_int = await discount_data[y].nominal.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
                await expect(this.page.locator(this.promotion_melaka_catalog_buyer_discount_popup_list_title+`>> nth=${y}`)).toHaveText('Dikon Rp '+minimum_fixed_amount_value_int);
                // Assert info minimum purchase
                await expect(this.page.locator(this.promotion_melaka_catalog_buyer_discount_popup_list_description+`>> nth=${y}`)).toHaveText('Min. Belanja '+await discount_data[y].minimum_purchase+'Produk');
            }
            break;
        default:
            throw Error('Please input : Percentage or Fixed Amount');
    }

    await this.page.click(this.promotion_melaka_catalog_buyer_discount_popup_close_button);
}

async validateTotalOrderPriceWithDiscount(catalog_data, discount_method, discount_set, ...products) {
    var qty = 0
    var total_product_qty = [];
    var total_product_prices_before_discount = 0
    var product_price_x_quantity = []
    // Calculate total quantity (product selected)
    for (let i = 0; i < products.length; i++)  {
        total_product_qty.push(products[i].quantity);
        qty += parseInt(total_product_qty[i]);
    }

    for (let i = 0; i < products.length; i++)  {
        // Get product price
        var product_price_str = products[i].product_price.replace('Rp', '');
        var product_price_int = product_price_str.replace(/[^\w\s]/gi, '');
        // Get product quantity
        var qty_int = products[i].quantity
        // Get the total of product price after multiplying the quantity
        product_price_x_quantity.push(parseInt(product_price_int * qty_int));
    }

    // Get total order price before discount
    for(var j = 0; j < product_price_x_quantity.length; j++){
        total_product_prices_before_discount += parseInt(product_price_x_quantity[j]);
    }
    console.log('Total price before discount :'+total_product_prices_before_discount);

    if (qty == await discount_set.minimum_purchase) {
        switch (discount_method){
            case ('Percentage'):
                // Get total discount
                var get_total_discount =  (total_product_prices_before_discount * await discount_set.percentage / 100)
                if (get_total_discount >= await discount_set.maximum_discount_amount) {
                    // Get total discount and more than with maximum discount amount
                    var get_total_discount = get_total_discount - await discount_set.maximum_discount_amount
                } else {
                    // Get total discount and less than with maximum discount amount
                    var get_total_discount = get_total_discount
                }
                console.log('Discount price :'+get_total_discount);

                // Get total discounted price
                if (get_total_discount >= await discount_set.maximum_discount_amount) {
                    var get_total_price_after_discount = total_product_prices_before_discount - await discount_set.maximum_discount_amount
                } else {
                    var get_total_price_after_discount = total_product_prices_before_discount - get_total_discount
                }
                console.log('Total price after discount :'+get_total_price_after_discount);

                // validate strike price
                var strike_price_expected_expected = total_product_prices_before_discount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
                await expect(this.page.locator(this.promotion_melaka_catalog_buyer_strike_price_text)).toHaveText('Rp '+strike_price_expected_expected);
                break;
            case ('Fixed Amount'):
                // Get total discount
                var get_total_discount =  await discount_set.nominal

                // Get total discounted price
                var get_total_price_after_discount = total_product_prices_before_discount - get_total_discount
                console.log('Total price after discount :'+get_total_price_after_discount);
                break;
            default:
                throw Error('Please input : Percentage or Fixed Amount');
            }
            // Validate total order price
            var total_order_price_expected_expected = get_total_price_after_discount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
            await expect(this.page.locator(this.promotion_melaka_catalog_buyer_total_price_text)).toHaveText('Rp '+total_order_price_expected_expected);

            // Save total discount
            catalog_data.total_discount = get_total_discount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    } else {
        // Assert strike price not showing (not eligible get discount) due to not met with criteria discount
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_strike_price_text)).not.toBeVisible();

        // Validate total order price
        var total_order_price_expected_expected = total_product_prices_before_discount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
        await expect(this.page.locator(this.promotion_melaka_catalog_buyer_total_price_text)).toHaveText('Rp '+total_order_price_expected_expected);
    }
}

async validateCatalogPageNotFound() {
    // Assert page not found title on catalog buyer header
    await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_page_not_found_title,{timeout:10000});
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_page_not_found_title)).toHaveText('Halaman tidak ditemukan.');
    // Assert page not found description on catalog buyer header
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_page_not_found_description)).toHaveText('Maaf, sepertinya halaman yang kamu cari sudah dihapus atau tidak tersedia.');
}

async searchProduct(nameSKU) {
    await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_search_bar);
    await this.page.locator(this.promotion_melaka_catalog_buyer_search_bar).click();
    await this.page.locator(this.promotion_melaka_catalog_buyer_search_bar).fill(nameSKU);
    await this.page.waitForTimeout(1000);
}

async validateSearchWithNoResult() {
    // validate search with no result
    await this.page.waitForSelector(this.promotion_melaka_catalog_buyer_search_no_result);
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_search_no_result)).toHaveText('Maaf, tidak ada hasil sesuai pencarian.');
    await expect(this.page.locator(this.promotion_melaka_catalog_buyer_search_no_result + ' + p')).toHaveText('Ubah pencarian untuk menampilkan produk.')
}

}
module.exports = {MelakaCatalogPromotionBuyerPage};
