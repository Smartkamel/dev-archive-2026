# 2026 Developer Field Archive

An interactive, client side 2026 engineering archive built for the [DEV New Year Challenge](https://dev.to/challenges/new-year-2026-12-30).

Live site: [smartkamel.github.io/dev-archive-2026](https://smartkamel.github.io/dev-archive-2026/)

![2026 Developer Field Archive preview](assets/preview-cover.png)

## What it does

* Loads a verifiable 2026 shipping ledger combining public GitHub repositories, merged upstream pull requests, published DEV articles, and npm/PyPI/Hugging Face download metrics.
* Lets any developer enter their own GitHub username, DEV username, and optional Solana address to generate their personal 2026 archive directly in the browser.
* Anchors the archive to a live **Solana** Mainnet Beta or Devnet RPC slot and blockhash, computes a deterministic WebCrypto SHA 256 digest of the canonical archive JSON, and formats a **Solana Memo Program** (`MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr`) payload that can be stamped on chain via Phantom or Solflare or exported to the Solana CLI.
* Exports a crisp `1200x630` PNG archive certificate locally via HTML Canvas with zero server uploads.

## Run locally

No build step or runtime dependencies are required:

```bash
python -m http.server 8080
```

Run the unit tests with Node 20+:

```bash
node --test test/archive.test.mjs
```

## License

MIT
