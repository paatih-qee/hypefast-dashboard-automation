const { expect } = require("@playwright/test");

class salesAppsCatalogPage{
    constructor(page){
        this.page = page;
        this.env = process.env.ENV;
        this.url = process.env[this.env+'_SAAS_DASHBOARD_URL'];

        this.catalog_list = '[data-testid="sales-app__catalog-gallery__list"]';
        this.catalog_tab_button = '[data-testid="sales_app__tabs__catalog"]';
        this.catalog_name_list = '[data-testid="sales-app__catalog-card__text__name"]';
        this.catalog_tab_branch_name_label = '[data-testid="sales-app__catalog-card__label__branch-name"]';
        this.order_tab_branch_name_label = '[data-testid="sales-app__order-card__label__branch-name"]';
        this.catalog_name_card_list = '[data-testid="sales-app__catalog-card"]';
        this.filter_location_button = '[data-testid="sales-branch-filter__button__branch-filter"]';
        this.catalog_branch_name_label = '[data-testid="sales-app__catalog-card__label__branch-name"]';
    }

    async verifyCatalogDisplayedInSalesApps(catalog_data) {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP verifyCatalogDisplayedInSalesApps-----");
        console.log("=========================================");

        await this.page.waitForSelector(this.catalog_list, { state: 'visible' });

        let catalog_found = false;
        let previous_count = 0;
        let max_scrolls = 20;
        let scroll_count = 0;

        while (!catalog_found && scroll_count < max_scrolls) {
            console.log(`Scroll attempt ${scroll_count + 1} of ${max_scrolls}`);
            
            // Get all catalog items in the current view
            const catalog_items = await this.page.$$(this.catalog_name_list);
            console.log(`Found ${catalog_items.length} catalogs in current view`);

            // Check each catalog in current view
            for (const catalog_item of catalog_items) {
                const catalog_name_in_list = await catalog_item.textContent();
                
                if (catalog_name_in_list.trim() === catalog_data.catalog_name) {
                    catalog_found = true;
                    console.log("Catalog " + catalog_data.catalog_name + " is displayed in sales apps");
                    break;
                }
            }

            // If found, stop scrolling
            if (catalog_found) {
                break;
            }

            // Check if no new items loaded (reached end of list)
            const current_count = catalog_items.length;
            if (current_count === previous_count) {
                console.log("No more catalogs to load - reached end of list");
                break;
            }
            
            previous_count = current_count;

            // Scroll to last catalog item to trigger lazy loading
            if (catalog_items.length > 0) {
                await catalog_items[catalog_items.length - 1].scrollIntoViewIfNeeded();
                console.log("Scrolled to load more catalogs");
                await this.page.waitForTimeout(1500);
            }
            scroll_count++;
        }

        if (!catalog_found) {
            throw new Error("Catalog " + catalog_data.catalog_name + " is NOT displayed in sales apps after scrolling " + scroll_count + " times");
        }

        console.log("Catalog verification completed successfully");
    }

    async userClickCatalogTab(){
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userClickCatalogTab-----");
        console.log("=========================================");

        await this.page.click(this.catalog_tab_button);
        console.log("User click Catalog Tab");
    }

    async verifyBranchNameOnCatalogTab(catalog_data){
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP verifyBranchNameOnCatalogTab-----");
        console.log("=========================================");
        
        const branch_name_label = await this.page.textContent(this.catalog_branch_name_label);
        
        // Get all catalog items in the list
        const catalog_items = await this.page.$$(this.catalog_name_card_list);
    
        let catalog_found = false;

        for (const catalog_item of catalog_items) {
        const catalog_name_in_list = await catalog_item.textContent();
        
            if (catalog_name_in_list.trim() === catalog_data.catalog_name) {
                catalog_found = true;
                console.log("Catalog " + catalog_data.catalog_name + " is displayed in sales apps");

                //verify branch name
                expect(branch_name_label).toBe(catalog_data.branch_name);
                console.log("Branch name " + catalog_data.branch_name + " is displayed on catalog card");
                break;
            }
        }
    }

    async userFiltersLocationOnSalesApps(organization_data){
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userFiltersLocationOnSalesApps-----");
        console.log("=========================================");
        // This filter only displayed in sales apps HQ account

        // Click on location filter button
        await this.page.waitForSelector(this.filter_location_button, { state: 'visible' });
        await this.page.click(this.filter_location_button);
        await this.page.waitForTimeout(1000);
        console.log("User click Location Filter button");

        // Select a location from the dropdown
        const location_filter_option = `xpath=//p/span[text()="${organization_data.branch_name}"]`;
                
        // Wait and click the matching option
        await this.page.waitForTimeout(500);
        const location_option = this.page.locator(location_filter_option);
        
        if (await location_option.isVisible()) {
            await location_option.click();
            console.log("User select location: " + organization_data.branch_name);
        } else {
            throw new Error("Location '" + organization_data.branch_name + "' not found in filter options");
        }
    }

    async verifyLocationHasBeenFilteredOnCatalogTab(organization_data){
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP verifyLocationHasBeenFilteredOnCatalogTab-----");
        console.log("=========================================");

        await this.page.waitForSelector(this.filter_location_button, { state: 'visible' });

        // Verify that the location filter is applied
        await this.page.waitForTimeout(1500);
        const selected_location = await this.page.textContent(this.filter_location_button);
        console.log("Verified location filter applied: " + selected_location);
        expect(selected_location).toContain(organization_data.branch_name);

        await this.page.waitForTimeout(1000);

        // Get all branch name labels from displayed catalogs
        const branch_labels = await this.page.$$(this.catalog_tab_branch_name_label);
        
        console.log(`Verifying ${branch_labels.length} catalog(s) have correct branch name`);
        
        let all_catalogs_valid = true;
        let invalid_branches = [];

        const expected_branch_name = organization_data.branch_name.trim();
        
        for (const branch_label of branch_labels) {
            const branch_name_text = await branch_label.textContent();
            const actual_branch_name = branch_name_text.trim();
            
            if (actual_branch_name !== expected_branch_name) {
                all_catalogs_valid = false;
                invalid_branches.push(actual_branch_name);
                console.log(`ERROR: Found catalog with wrong branch name: "${actual_branch_name}"`);
            } else {
                console.log(`✓ Catalog with correct branch name: "${actual_branch_name}"`);
            }
        }
        
        if (!all_catalogs_valid) {
            throw new Error(
                `Filter validation failed! Expected all catalogs to have branch "${expected_branch_name}", ` +
                `but found ${invalid_branches.length} catalog(s) with wrong branch: [${invalid_branches.join(', ')}]`
            );
        }
        
        console.log(`All ${branch_labels.length} catalog(s) belong to branch: "${expected_branch_name}"`);
    }

    async verifyLocationHasBeenFilteredOnOrderTab(organization_data){
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP verifyLocationHasBeenFilteredOnOrderTab-----");
        console.log("=========================================");
        // Verify that the location filter is applied

        await this.page.waitForTimeout(1500);
        const selected_location = await this.page.textContent(this.filter_location_button);
        console.log("Verified location filter applied: " + selected_location);
        expect(selected_location).toContain(organization_data.branch_name);

        await this.page.waitForTimeout(1000);

        // Get all branch name labels from displayed catalogs
        const branch_labels = await this.page.$$(this.order_tab_branch_name_label);
        
        console.log(`Verifying ${branch_labels.length} catalog(s) have correct branch name`);
        
        let all_catalogs_valid = true;
        let invalid_branches = [];
        
        const expected_branch_name = organization_data.branch_name.trim();
        for (const branch_label of branch_labels) {
            const branch_name_text = await branch_label.textContent();
            const actual_branch_name = branch_name_text.trim();
            
            if (actual_branch_name !== expected_branch_name) {
                all_catalogs_valid = false;
                invalid_branches.push(actual_branch_name);
                console.log(`ERROR: Found catalog with wrong branch name: "${actual_branch_name}"`);
            } else {
                console.log(`✓ Catalog with correct branch name: "${actual_branch_name}"`);
            }
        }
        
        if (!all_catalogs_valid) {
            throw new Error(
                `Filter validation failed! Expected all catalogs to have branch "${expected_branch_name}", ` +
                `but found ${invalid_branches.length} catalog(s) with wrong branch: [${invalid_branches.join(', ')}]`
            );
        }
        
        console.log(`All ${branch_labels.length} catalog(s) belong to branch: "${expected_branch_name}"`);
    }
}

module.exports = {salesAppsCatalogPage};