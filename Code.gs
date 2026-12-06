/**
 * ParseShelf Amazon Best Sellers & ASIN Lookup helpers for Google Sheets.
 * Uses ParseShelf's free zero-auth public JSON endpoint (no API key needed for tracked US ASINs):
 *   https://parseshelf.com/api/v1/public/asin-badge/{ASIN}.json
 * Docs: https://parseshelf.com/best-sellers/google-sheets/
 */

var PARSESHELF_BADGE_BASE = "https://parseshelf.com/api/v1/public/asin-badge/";

function _psExtractAsin_(input) {
  var raw = String(input || "").trim();
  var m = raw.match(/(?:\/dp\/|\/gp\/product\/|\/asin\/|^)([A-Z0-9]{10})(?:[/?#]|$)/i);
  return m ? m[1].toUpperCase() : "";
}

function _psFetchBadge_(asinInput) {
  var asin = _psExtractAsin_(asinInput);
  if (!asin) {
    throw new Error("Enter a valid 10-character Amazon ASIN or product URL.");
  }
  var cache = CacheService.getScriptCache();
  var key = "ps_badge_" + asin;
  var cached = cache.get(key);
  if (cached) {
    return JSON.parse(cached);
  }
  var resp = UrlFetchApp.fetch(PARSESHELF_BADGE_BASE + asin + ".json", {
    muteHttpExceptions: true,
    headers: { "Accept": "application/json" }
  });
  if (resp.getResponseCode() !== 200) {
    throw new Error("ASIN " + asin + " not in tracked Top-100 catalog (HTTP " + resp.getResponseCode() + ").");
  }
  var text = resp.getContentText();
  cache.put(key, text, 1800); // 30 minutes
  return JSON.parse(text);
}

/**
 * Returns the latest observed Amazon US price (USD) for a tracked ASIN.
 * @param {string} asin Amazon ASIN or product URL (e.g. "B0CQVWW5QK").
 * @return {number} Latest observed price in USD.
 * @customfunction
 */
function PARSESHELF_PRICE(asin) {
  var data = _psFetchBadge_(asin);
  return data.price_now != null ? Number(data.price_now) : "";
}

/**
 * Returns the latest observed Amazon US Best Sellers Rank (BSR) for a tracked ASIN.
 * @param {string} asin Amazon ASIN or product URL.
 * @return {number} Latest observed Best Sellers Rank.
 * @customfunction
 */
function PARSESHELF_BSR(asin) {
  var data = _psFetchBadge_(asin);
  return data.latest_rank != null ? Number(data.latest_rank) : "";
}

/**
 * Returns empirical monthly unit sales estimate and estimated 2026 FBA net payout (USD) as a 1x5 row:
 * [Title, Rank, Price USD, Est. Monthly Units, FBA Net Payout USD].
 * @param {string} asin Amazon ASIN or product URL.
 * @return {Array<Array>} 1-row summary table.
 * @customfunction
 */
function PARSESHELF_SUMMARY(asin) {
  var d = _psFetchBadge_(asin);
  return [[
    d.title || d.asin,
    d.latest_rank != null ? Number(d.latest_rank) : "",
    d.price_now != null ? Number(d.price_now) : "",
    d.est_monthly_units != null ? Number(d.est_monthly_units) : "",
    d.fba_net_payout != null ? Number(d.fba_net_payout) : ""
  ]];
}

/**
 * Returns verified 14-day ChatGPT / Claude / Perplexity shopping lookup count for a tracked ASIN.
 * @param {string} asin Amazon ASIN or product URL.
 * @return {number} 14-day verified AI shopping lookup count reaching ParseShelf.
 * @customfunction
 */
function PARSESHELF_AI_DEMAND(asin) {
  var data = _psFetchBadge_(asin);
  return Number(data.total_ai_14d || 0);
}

/**
 * Returns the high-resolution (_AC_SL1500_) Amazon CDN image URL for a tracked ASIN.
 * @param {string} asin Amazon ASIN or product URL.
 * @return {string} High-res Amazon CDN image URL.
 * @customfunction
 */
function PARSESHELF_IMAGE(asin) {
  var data = _psFetchBadge_(asin);
  return data.highres_image_url || data.image_url || "";
}
