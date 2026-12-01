# scanmyprivacy-cli

A lightweight, zero-dependency CLI and Node.js library to check your public IPv4/IPv6 exposure, ASN, and VPN status from the terminal—with **zero IP logging** and **no tracking**.

Powered by [ScanMyPrivacy](https://scanmyprivacy.com).

## Features

- **Zero dependencies:** Uses native Node.js `fetch` (Node 18+) with no third-party packages.
- **Privacy-first:** Visitor IP addresses are never written to logs or databases.
- **Keyless mode:** Works out of the box for instant IPv4 and IPv6 checks.
- **Extended diagnostics:** Supports optional API keys for geolocation, ASN, and VPN/hosting detection.

## Installation & Quick Start

Run directly without installing via `npx`:

```bash
npx scanmyprivacy-cli
```

Or install globally:

```bash
npm install -g scanmyprivacy-cli
scanmyprivacy --json
```

### Options

| Flag | Description |
| :--- | :--- |
| `--ipv6` | Query the IPv6-only endpoint (`://scanmyprivacy.com`) |
| `--json` | Print formatted JSON output |
| `--key <token>` | Pass an API key (or set `SCANMYPRIVACY_API_KEY`) for geolocation, ASN, and VPN likelihood |
| `-h, --help` | Display help |

## Programmatic Usage

```javascript
const { checkExposure } = require("scanmyprivacy-cli");

(async () => {
  const data = await checkExposure();
  console.log(data);
})();
```

## Full Browser & Network Diagnostics

Terminal checks cannot detect browser-level leaks. For **DNS leak tests**, **WebRTC leak tests**, **browser fingerprinting**, and **pre-consent tracker audits**, visit [scanmyprivacy.com](https://scanmyprivacy.com).

## License

MIT
