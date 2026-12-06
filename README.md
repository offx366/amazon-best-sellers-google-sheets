# Amazon Best Sellers to Google Sheets (Free `IMPORTDATA` + Apps Script)

Export daily **Amazon.com US Best Sellers** lists, observed prices, BSR history, empirical monthly sales estimates, 2026 FBA net payouts, and verified ChatGPT shopping lookup counts straight into **Google Sheets** — no proxies, no scraping code, and no Seller Central OAuth required.

Powered by [ParseShelf](https://parseshelf.com/) (not affiliated with Amazon).

## Option 1: 1-Line `IMPORTDATA` Formula (No Code)

Paste any formula below into cell `A1` in Google Sheets:

```excel
=IMPORTDATA("https://parseshelf.com/best-sellers/kitchen/top-100.csv")
```

Popular US department CSV feeds (free preview of Top 5 ranks; add `?key=YOUR_LIST_KEY` from [Tracker Pro](https://parseshelf.com/feed/) for all 100 ranks across all 200 lists):

| Amazon US Department | Google Sheets Formula |
|---|---|
| All 200 Categories Directory | `=IMPORTDATA("https://parseshelf.com/best-sellers/categories.csv")` |
| Kitchen & Dining | `=IMPORTDATA("https://parseshelf.com/best-sellers/kitchen/top-100.csv")` |
| Beauty & Personal Care | `=IMPORTDATA("https://parseshelf.com/best-sellers/beauty/top-100.csv")` |
| Electronics | `=IMPORTDATA("https://parseshelf.com/best-sellers/electronics/top-100.csv")` |
| Home & Kitchen | `=IMPORTDATA("https://parseshelf.com/best-sellers/home-garden/top-100.csv")` |
| Health & Household | `=IMPORTDATA("https://parseshelf.com/best-sellers/hpc/top-100.csv")` |
| Toys & Games | `=IMPORTDATA("https://parseshelf.com/best-sellers/toys-and-games/top-100.csv")` |
| Sports & Outdoors | `=IMPORTDATA("https://parseshelf.com/best-sellers/sporting-goods/top-100.csv")` |

Full setup guide: [Amazon Best Sellers in Google Sheets](https://parseshelf.com/best-sellers/google-sheets/)

## Option 2: Zero-Auth ASIN Custom Functions (`Code.gs`)

1. Open your Google Sheet → **Extensions → Apps Script**.
2. Paste [`Code.gs`](./Code.gs) and click **Save**.
3. Use any of these custom functions directly in cells (cached 30 min per ASIN via `CacheService`):

```excel
=PARSESHELF_PRICE("B0CQVWW5QK")
=PARSESHELF_BSR("B0CQVWW5QK")
=PARSESHELF_SUMMARY("B0CQVWW5QK")
=PARSESHELF_AI_DEMAND("B0CQVWW5QK")
=PARSESHELF_IMAGE("B0CQVWW5QK")
```

`Code.gs` reads ParseShelf's free, zero-auth JSON badge API:
```
GET https://parseshelf.com/api/v1/public/asin-badge/{ASIN}.json
```

## Live Embeddable BSR & Price Chart (Markdown / HTML)

[![Amazon BSR & Price History Chart — ParseShelf](https://parseshelf.com/best-sellers/badge/chart/B0CQVWW5QK.svg)](https://parseshelf.com/best-sellers/asin/B0CQVWW5QK/)

## Related Free Tools

- [Amazon Best Sellers Tracker (200 US Lists)](https://parseshelf.com/best-sellers/)
- [Free Amazon Product Image Downloader (High-Res, No Login)](https://parseshelf.com/tools/amazon-image-downloader/)
- [Free Amazon Sales Estimator & BSR Calculator](https://parseshelf.com/best-sellers/sales-estimator/)
- [Free Amazon ASIN Lookup & Extractor](https://parseshelf.com/free-amazon-asin-extractor/)
- [Amazon Product Data REST API Docs](https://parseshelf.com/docs/amazon-api/) & [Free MCP Server](https://parseshelf.com/amazon-mcp-server/)
