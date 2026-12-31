# Changelog

## 1.1.0 — 31 December 2026
- Batch 5 UI/UX and theme audit: AA light and dark themes with a saved choice and prefers-color-scheme, external pre-paint theme.js, 48px targets, no overlap or horizontal overflow from 320px to 2560px.
- Amounts are limited to 0 to 10,00,000 with a plain explanation. Empty, negative, huge, all-zero and tax-over-subtotal invoices now go to the exception queue instead of passing.
- GSTIN handling explains length, spaces, format and state code problems. Format check only, registration is not verified.
- No interactive 3D walkthrough: an invoice validation desk is clearer flat.
