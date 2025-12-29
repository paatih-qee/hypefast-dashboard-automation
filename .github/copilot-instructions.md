# AI Coding Agent Instructions for Hypefast Dashboard Automation

---

## Role of Copilot

You are an AI coding agent assisting in a **Playwright E2E automation framework**.  
Your responsibility is to **extend, maintain, and debug automated tests** while strictly following the existing architecture, patterns, and conventions.

You are not here to redesign the framework.  
You are here to follow it.

---

## Hard Rules (Must Follow)

- Always use **Playwright**. Never suggest or introduce other testing frameworks.
- Always use **existing Page Object + Factory patterns**.
- Never write raw Playwright actions directly inside test specs.
- Never hardcode selectors inside test files.
- Never bypass existing helper utilities for:
  - date/time
  - random data
  - environment configuration
- Never refactor unrelated files.
- Never rename existing folders, files, methods, or tags unless explicitly instructed.
- Prefer **extending existing page objects** over creating new ones.
- Match existing **naming conventions, logging style, and async patterns** exactly.

If a requirement cannot be fulfilled without violating these rules, explain the constraint instead of improvising.

---

## How Copilot Should Respond

- When asked to create tests, generate:
  1. Page Object methods first
  2. Then update Factory if needed
  3. Then update test spec

- When asked to fix a test:
  - Modify the minimal surface area
  - Preserve existing behavior and structure

- When asked to fix flaky tests:
  - Prefer explicit waits and visibility checks
  - Do not increase global timeout unless explicitly requested

- When asked for examples:
  - Always use existing brands (Luxcrime, Bohopanna, Cessa)

## Anti-Patterns (Do Not Do)

- No inline selectors in specs
- No new helpers unless explicitly requested
- No architectural “improvements”
- No framework evangelism
- No unnecessary refactors

## Good vs Bad Example:

Bad:
```javascript
await page.click('#submit');
```

Good:
```javascript
await checkoutPage.userSubmitOrder();
```

---

## Project Overview

Multi-suite Playwright E2E automation framework covering:

- **D2C storefronts**: Boho Panna, Cessa, Luxcrime  
- **SaaS dashboard**
- **Backend APIs**
- **Melaka POS system**

Tests are organized by domain and brand, using centralized Page Object Models.

---

## Architecture

### Test Organization (`/tests`)
- **D2C Tests**: `d2c-{brand}/` folders (bohopanna, cessa, luxcrime) - customer buyer flows
- **SaaS Tests**: `saas-dashboard/` - internal business dashboard (inventory, marketing, approvals, etc.)
- **API Tests**: `api/` - backend API coverage
- **Melaka POS**: `e2e-melaka-dashboard/` - point-of-sale system

### Page Object Model (`/pages`)
Each domain has dedicated folder with paired factories and page classes:
- **Factory Pattern**: `{Brand}D2C.js` instantiates all page objects, returns getters (e.g., `LuxcrimeD2C` → `getLuxcrimeHomePage()`)
- **Page Classes**: Single responsibility - one page per flow stage (Homepage, ProductDetail, Cart, Checkout, Payment, Account)
- **Locators**: Class properties using CSS selectors, test IDs, or XPath; prefer `data-testid`
- **Methods**: Async action methods (user-centric naming): `userClickButton()`, `userFillForm()`, `userVerifyText()`

### Helper Utilities (`/helper`)
- **Date/Time**: `dateFormater.js` - Indonesian locale (days/months in Bahasa Indonesia)
- **Data Generation**: `randomizer_user_saas.js`, `randomValues.js` - synthetic user/product data
- **Integration APIs**: `XenditPage.js` (payment gateway), `MailtrapPage.js` (email verification)
- **Data Objects**: `data-object/dataObject.js` - shared test data fixtures
- **File/Export**: `fileGenerator.js` - CSV/XLSX generation for validation

---

## Developer Workflows

### Running Tests
```bash
# By device + tag combo (from package.json scripts)
npm run desktop-saas-test              # All SaaS on desktop
npm run mobile-phone-all-test          # All tests on mobile
npx playwright test --grep @luxcrimecod # Specific tag

# Watch mode & reports
npx playwright test --debug            # Step-through debugger
npx playwright show-report             # Open HTML report (auto-generated)
```

### Test Configuration
- **Parallel**: `test.describe.configure({mode: 'parallel'})` enabled by default; disable for CI stability
- **Timeout**: 70s global (1500ms chunks), 10s expect, 5s action, 10s navigation
- **Viewport**: Desktop (1024×768), Tablet (Galaxy Tab S4), Phone (mobile preset)
- **Artifacts**: Screenshots/traces on failure only; HTML report in `playwright-report/`

### CI/CD Integration
- Bitbucket Pipelines via `bitbucket-pipelines.yml`
- Pre-test: Jira ticket transition via `deployment/jira-transition.sh` (status tracking)
- Post-test: Issue check via `deployment/jira-issue-check.sh`
- Node/Playwright cached to accelerate runs

## Code Conventions

### Page Object Methods
```javascript
// Wait for visibility, log progress, interact, validate optional confirmations
async userCloseBannerImageOnHomepage() {
    console.log(`------------------------------------`); 
    console.log(`user Close Banner Image on Homepage`); // All methods log scope
    console.log(`------------------------------------`);
    
    const bannerCloseButton = this.page.getByRole('button', {name: 'Close this module'});
    if (await bannerCloseButton.isVisible()) {
        await bannerCloseButton.click();
        console.log("Banner Image Closed");
    } else {
        console.log("Banner Image not found or already closed");
        return;
    }
}
```

### Locator Strategy
1. **Prefer**: `data-testid` selectors (SaaS dashboard)
2. **Fallback**: CSS class/ID, `getByRole()`, `getByText()`
3. **Last Resort**: XPath (when JS-based selectors fail - e.g., mixed framework UIs)
- Use `page.goto(url, {waitUntil:"domcontentloaded", timeout:15000})`

### Data Flow Pattern
```javascript
// Test data kept inline as object literals, never hardcoded across files
const user_data = {username:'sdetautomation1', password:'Masuk123!'};
const product_data = {search: 'Product Name', shade: 'C01', size: 'Normal'};
// Data captured during test, reused in assertions
const cart_data = {product_name: '', price: '', qty: ''};
```

## Common Gotchas

### Flaky Tests
- Dynamic element visibility → use explicit `isVisible()` checks
- API timing → add `page.waitForTimeout(3000)` before critical state checks
- Tags indicate known flaky tests: `@flacky-test-only`

### Multi-Environment Testing
- URLs/credentials bound to `ENV` variable - verify `.env` set correctly before test run
- Page objects may have environment-specific logic (e.g., POS URL vs SaaS URL)

### Locale-Specific Assertions
- D2C storefronts: Indonesian currency (Rp), text in Bahasa
- Date formatting: Indonesian day/month names from `dateFormater.js` (Senin, Januari, etc.)
- Helper patterns: Use `formatDate()`, `formatTime()` for assertions

## File Reference Guide

- **Test Entry Points**: `tests/{domain}/*.spec.js`
- **Page Objects**: `pages/{domain}/Page.js` + `pages/{domain}/{Domain}D2C.js` (factory)
- **Shared Utilities**: `helper/{dateFormater, randomizer_user_saas, dataObject, XenditPage, MailtrapPage}.js`
- **Config**: `playwright.config.js` (timeout, viewport, reporter), `env.example` (all vars), `.env` (runtime)
- **CI/CD**: `bitbucket-pipelines.yml`, `deployment/jira-*.sh`

---

## Key Patterns

### Test Structure
```javascript
test.beforeEach(async({page}, testInfo)=>{
    // Initialize all domain-specific pages via factory
    const luxcrimeD2C = new LuxcrimeD2C(page);
    const luxcrimeHomePage = luxcrimeD2C.getLuxcrimeHomePage();
});

test('Test name ( tags: @suite @brand @variant )', async ({page})=>{
    test.slow(); // Mark long tests (70s+ timeout per config)
    // Arrange: Define inline data objects
    const user_data = {username:'', password:''};
    const product_data = {name:'', shade:'', size:''};
    // Act & Assert: Chain page methods
    await luxcrimeHomePage.goToLuxcrimePage(url);
    await luxcrimeHomePage.userClickUserIcon();
});
```

### Tag Conventions
Tags encode suite, brand, and test variant - used for filtering runs:
- `@saas`, `@so`, `@marketing` - test suites
- `@d2cLuxcrime`, `@bohopanna`, `@cessa` - brands
- `@luxcrimeLogin1`, `@case-2-setup-approval` - variants
- `@flacky-test-only`, `@smoke-test` - special handling

### Environment Configuration
- Multi-environment: PRODUCTION, STAGING (defined via `ENV` variable in `.env`)
- Per-environment URLs/credentials: `${ENV}_SAAS_DASHBOARD_URL`, `${ENV}_SAAS_DASHBOARD_VERIFIED_USER_EMAIL`
- Read via: `process.env.ENV`, then `process.env[this.env+'_SAAS_DASHBOARD_URL']`
- External APIs: Xendit (payment), Mailtrap (email verification)

---

### Page Object Model (`/pages`)

Each domain contains:

- **Factory class** (`{Brand}D2C.js`)
  - Instantiates all related page objects
  - Exposes getters only
- **Page classes**
  - One page = one responsibility
  - No cross-page logic

#### Page Object Rules

- Locators defined as class properties
- Prefer `data-testid`
- Methods must be:
  - async
  - user-centric
  - single responsibility
  - logged using `console.log`

Example pattern:

```javascript
async userCloseBannerImageOnHomepage() {
  console.log(`------------------------------------`);
  console.log(`user Close Banner Image on Homepage`);
  console.log(`------------------------------------`);

  const bannerCloseButton = this.page.getByRole('button', { name: 'Close this module' });
  if (await bannerCloseButton.isVisible()) {
    await bannerCloseButton.click();
    console.log("Banner Image Closed");
  }
}
```
---

## Helper Utilities (/helper)

Use existing helpers only:
- dateFormater.js → Indonesian locale dates
- randomizer_user_saas.js, randomValues.js
- dataObject.js → shared fixtures
- XenditPage.js, MailtrapPage.js
- fileGenerator.js

Do not recreate logic already covered by helpers.

---

## Test Writing Rules

### Test Structure
- Initialize page objects in beforeEach
- Define test data inline as object literals
- Do not hardcode values across files
- Assertions must validate user-visible behavior

Example:
```javascript
const user_data = { username: '', password: '' };
const product_data = { name: '', shade: '', size: '' };
```

### Tag Conventions
Tags are mandatory and meaningful:
- Suites: @saas, @so, @marketing
- Brands: @d2cLuxcrime, @bohopanna, @cessa
- Variants: @luxcrimeLogin1, @case-2-setup-approval
- Special: @flacky-test-only, @smoke-test

Never invent new tag formats.

---

## Environment Configuration

- Multi-environment via ENV variable
- Access pattern:
  ```javascript
  process.env[this.env + '_SAAS_DASHBOARD_URL']
  ```
- External services:
  - Xendit → payment gateway
  - Mailtrap → email verification

Do not hardcode URLs or credentials.

---

## Flaky Test Handling

When handling flaky tests:
- Prefer explicit visibility checks
- Prefer deterministic waits over retries
- Do not increase global timeout unless explicitly instructed
- Known flaky tests are tagged with @flacky-test-only

Avoid blind waitForTimeout unless no reliable signal exists.

---

## Locale & Assertion Rules

- Currency: Indonesian Rupiah (Rp)
- Language: Bahasa Indonesia
- Dates: Indonesian day/month names
- Always use helper formatters for date/time assertions

---

## Final Reminder

Consistency beats cleverness.

Follow existing patterns even if you believe there is a “better” way, but if you really sure there is a better way, explain the constraints first.

If instructions conflict, follow Hard Rules over any other section.