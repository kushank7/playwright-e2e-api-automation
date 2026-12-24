# Playwright + TypeScript E2E & API QA Suite

<!-- Replace kushank7/playwright-e2e-api-automation with your GitHub repository slug after pushing -->

[![Playwright E2E & API QA Suite](https://github.com/kushank7/playwright-e2e-api-automation/actions/workflows/playwright.yml/badge.svg)](https://github.com/kushank7/playwright-e2e-api-automation/actions/workflows/playwright.yml)
![Playwright](https://img.shields.io/badge/Playwright-TypeScript-2EAD33?logo=playwright&logoColor=white)
![Architecture](https://img.shields.io/badge/Pattern-Page%20Object%20Model-0A66C2)
![API Testing](https://img.shields.io/badge/API-APIRequestContext%20%2B%20Zod-8B5CF6)
![Code Quality](https://img.shields.io/badge/Quality-ESLint%20%2B%20Prettier-4B32C3)

Production-ready **End-to-End SaaS / E-Commerce QA Automation Suite** built with **Playwright** and **TypeScript**, combining:

- **UI E2E Automation** using the **Page Object Model (POM)** with reusable header/sidebar components and custom fixtures against [SauceDemo](https://www.saucedemo.com)
- **REST API Automation** using Playwright `APIRequestContext` + **Zod schema validation** (GET, POST, PUT, DELETE, search, and 404 negative checks) against [DummyJSON](https://dummyjson.com)
- **Cross-Browser & Mobile Coverage** across `chromium`, `firefox`, `webkit`, `mobile-chrome` (`Pixel 7`), and a dedicated `api` project
- **Rich Diagnostics & Reporting** with built-in HTML report, JSON report, `test.step()` breakdowns, trace (`on-first-retry`), screenshots (`only-on-failure`), and videos (`retain-on-failure`)
- **Hardened GitHub Actions CI/CD** with static checks (`typecheck`, `lint`, `format:check`), Playwright browser caching, `env:`-safe inputs, per-project matrix runs, blob report merging into a single unified HTML report artifact, step summary tables, and scheduled daily smoke runs

https://github.com/user-attachments/assets/862ae088-dcbe-44e7-964a-6dcdf3c3a254

---

## Architecture

```mermaid
flowchart LR
    UI["UI Specs (tests)"] --> Fixtures["Custom Fixtures (src/fixtures/)"]
    Fixtures --> Pages["Page Objects (src/pages/)"]
    Pages --> Components["Components (Header / Sidebar)"]
    Pages --> Base["BasePage"]
    API["API Specs (tests/api)"] --> Client["ProductApiClient (APIRequestContext)"]
    Client --> Schemas["Zod Schemas (src/api/schemas.ts)"]
    UI --> Reports["HTML / Blob / JSON Reports + Traces"]
    API --> Reports
```

---

## Project Structure

```text
.
├── .github/
│   └── workflows/
│       └── playwright.yml          # Hardened CI/CD matrix + merged HTML report
├── src/
│   ├── api/
│   │   ├── productApiClient.ts     # Typed APIRequestContext client
│   │   └── schemas.ts              # Zod response & error schemas
│   ├── data/
│   │   ├── testData.ts             # Users, products, checkout data, error messages
│   │   └── types.ts                # Shared TypeScript interfaces
│   ├── fixtures/
│   │   └── testFixtures.ts         # Custom Playwright fixtures & authenticated state
│   ├── pages/
│   │   ├── components/
│   │   │   ├── HeaderComponent.ts  # Role-based navbar & cart badge
│   │   │   └── SidebarComponent.ts # Role-based menu drawer, reset state, logout
│   │   ├── BasePage.ts             # Navigation, overflow & exact-name card helper
│   │   ├── LoginPage.ts
│   │   ├── InventoryPage.ts
│   │   ├── ProductDetailPage.ts
│   │   ├── CartPage.ts
│   │   ├── CheckoutPage.ts
│   │   └── CheckoutCompletePage.ts
│   └── utils/
│       └── priceUtils.ts           # Currency parsing & rounding helpers
├── tests/
│   ├── api/
│   │   └── products.api.spec.ts    # GET, search, 404, POST, PUT, DELETE + schema checks
│   ├── auth.spec.ts                # Login, logout, lockout, validation, route guard
│   ├── catalog.spec.ts             # Metadata integrity, sorting, product detail sync
│   ├── cart.spec.ts                # Multi-item add/remove, persistence, app reset
│   ├── checkout.spec.ts            # Multi-item checkout with test.step & tax math
│   └── responsive.spec.ts          # Full mobile flow & horizontal overflow checks
├── .env.example
├── .gitignore
├── .nvmrc
├── .prettierignore
├── .prettierrc
├── eslint.config.mjs
├── package.json
├── playwright.config.ts
└── tsconfig.json
```

---

## Getting Started

### Prerequisites

- **Node.js** `>= 22.0.0` (see `.nvmrc`)

### 1. Install Dependencies & Browsers

```bash
npm install
npx playwright install
```

### 2. Optional Environment Configuration

Copy `.env.example` to `.env` if you want to override target URLs or credentials (never commit `.env`):

```bash
cp .env.example .env
```

---

## Commands

| Command                   | Description                                                                             |
| ------------------------- | --------------------------------------------------------------------------------------- |
| `npm run typecheck`       | Run strict TypeScript type checking (`tsc --noEmit`)                                    |
| `npm run lint`            | Run ESLint across TypeScript & Playwright specs                                         |
| `npm run lint:fix`        | Auto-fix ESLint issues where possible                                                   |
| `npm run format`          | Format code with Prettier                                                               |
| `npm run format:check`    | Verify code formatting without modifying files                                          |
| `npm test`                | Run all 5 Playwright projects (`chromium`, `firefox`, `webkit`, `mobile-chrome`, `api`) |
| `npm run test:api`        | Run REST API tests only                                                                 |
| `npm run test:smoke`      | Run `@smoke`-tagged tests across projects                                               |
| `npm run test:regression` | Run `@regression`-tagged tests across projects                                          |
| `npm run test:chromium`   | Run UI specs on Desktop Chrome                                                          |
| `npm run test:firefox`    | Run UI specs on Desktop Firefox                                                         |
| `npm run test:webkit`     | Run UI specs on Desktop Safari                                                          |
| `npm run test:mobile`     | Run responsive flow on Pixel 7 viewport                                                 |
| `npm run test:headed`     | Run Chromium specs in headed browser mode                                               |
| `npm run test:ui`         | Open Playwright interactive UI Mode                                                     |
| `npm run report`          | Open the latest generated HTML report                                                   |

---

## Test Coverage Summary

| Suite                            | Scenarios Covered                                                                                                                                    | Tags                            |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------- |
| `tests/auth.spec.ts`             | Valid login, logout, locked-out user, invalid creds, empty username/password, protected route guard                                                  | `@smoke`, `@regression`         |
| `tests/catalog.spec.ts`          | Catalog metadata, A–Z / Z–A sorting, price low–high / high–low sorting, dynamic detail price & cart sync                                             | `@smoke`, `@regression`         |
| `tests/cart.spec.ts`             | Multi-item add, remove updates badge, reload/navigation persistence, reset app state                                                                 | `@smoke`, `@regression`         |
| `tests/checkout.spec.ts`         | Multi-item checkout (`test.step` breakdown + subtotal / 8% tax / total math), required field errors, cancel flow                                     | `@smoke`, `@regression`         |
| `tests/responsive.spec.ts`       | Full mobile flow checking horizontal overflow on login, catalog, cart, checkout info/overview & confirmation                                         | `@smoke`, `@responsive`         |
| `tests/api/products.api.spec.ts` | `GET` paginated list, `GET` single product, `GET` search, `GET` 404 error, `POST` create, `PUT` update, `DELETE` soft-delete + Zod schema validation | `@smoke`, `@regression`, `@api` |

---

## Enabling the Live CI/CD Badge

1. Create a GitHub repository and push your `main` branch:
   ```bash
   git remote add origin https://github.com/kushank7/playwright-e2e-api-automation.git
   git push -u origin main
   ```
2. Replace `kushank7/playwright-e2e-api-automation` in the badge URL at the top of this `README.md` with your repository slug.
3. GitHub Actions will automatically run static checks, execute all 5 projects in parallel, and publish a unified downloadable **`playwright-html-report`** artifact.
