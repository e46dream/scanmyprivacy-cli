#!/usr/bin/env node

const { checkExposure } = require("../src/index");

const args = process.argv.slice(2);

if (args.includes("--help") || args.includes("-h")) {
  console.log(`
scanmyprivacy-cli - Check public IPv4/IPv6 exposure and VPN status from your terminal

Usage:
  scanmyprivacy [options]

Options:
  --ipv6          Query the IPv6-only endpoint (://scanmyprivacy.com)
  --json          Output raw JSON
  --key <token>   Use an API key for ASN, geolocation, and VPN likelihood
  -h, --help      Show this help message

Full web scan (DNS leaks, WebRTC leaks, browser fingerprint):
  https://scanmyprivacy.com
`);
  process.exit(0);
}

const isJson = args.includes("--json");
const isIpv6 = args.includes("--ipv6");
const keyIndex = args.indexOf("--key");
const apiKey = keyIndex !== -1 ? args[keyIndex + 1] : process.env.SCANMYPRIVACY_API_KEY;

(async () => {
  try {
    const result = await checkExposure({ apiKey, ipv6: isIpv6 });

    if (isJson) {
      console.log(JSON.stringify(result, null, 2));
      return;
    }

    console.log("\nScanMyPrivacy Exposure Check");
    console.log("----------------------------");
    for (const [key, value] of Object.entries(result)) {
      if (value !== null && value !== undefined && typeof value !== "object") {
        console.log(`${key.padEnd(14)}: ${value}`);
      }
    }
    console.log("\nRun full DNS, WebRTC & fingerprint tests at: https://scanmyprivacy.com\n");
  } catch (err) {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  }
})();
