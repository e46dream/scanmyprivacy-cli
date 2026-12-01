const DEFAULT_BASE_URL = "https://ipv4.scanmyprivacy.com/api/ip";

/**
 * Fetches public IPv4 or IPv6 exposure details from ScanMyPrivacy.
 * @param {object} options
 * @param {string} [options.apiKey] Optional API key for geolocation/ASN/VPN score
 * @param {boolean} [options.ipv6] Force IPv6-only endpoint
 * @returns {Promise<object>}
 */
async function checkExposure({ apiKey, ipv6 = false } = {}) {
  const endpoint = ipv6 ? "https://scanmyprivacy.com" : DEFAULT_BASE_URL;
  const headers = {
    Accept: "application/json",
    "User-Agent": "scanmyprivacy-cli/1.0.0"
  };

  if (apiKey) {
    headers["x-api-key"] = apiKey;
  }

  const response = await fetch(endpoint, { headers });
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  const contentType = response.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    return response.json();
  }

  const text = (await response.text()).trim();
  if (text.startsWith("<")) {
  throw new Error("Received HTML instead of an IP address from endpoint");
  }
  return { ip: text, version: text.includes(":") ? 6 : 4 };
}

module.exports = { checkExposure };
