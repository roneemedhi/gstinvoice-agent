# GST Invoice Desk Agent

Extracts GST invoices, validates totals and GSTIN, queues exceptions, and exports Tally-ready CSV.

🚀 **Live Interactive Demo:** [Launch App](https://gstinvoice.productbyronee.me)  
🌐 **Full Executive Portfolio:** [productbyronee.me](https://productbyronee.me)

- Proposed repo: `roneemedhi/gstinvoice-agent` (not created yet)
- Buyer: CA firms and SMB finance teams
- Pricing: ₹14,999 setup + ₹5,999/mo up to 500 docs
- Kill criteria: Kill if field accuracy is under 98% on 100 docs, or exceptions over 20%.
- Status: local simulated demo, enquiry-only, no payments, no live messaging, no hardcoded password. Enquiries save to browser localStorage only; admin inbox exports JSON.

## Run locally
`npm run serve` then open http://localhost:8805

## Test
`npm test`

## Publish (only after Ronee approval)
Create public repo `roneemedhi/gstinvoice-agent`, push this folder, deploy Cloudflare Workers static assets with the included `wrangler.jsonc` (custom domain `gstinvoice.productbyronee.me`), verify title, footer, demo and `/health.json` in a fresh tab.

© Ronee Medhi · [productbyronee.me](https://productbyronee.me) · [LinkedIn](https://www.linkedin.com/in/roneemedhi)
