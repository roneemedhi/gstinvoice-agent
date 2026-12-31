# GST Invoice Desk Agent

> Most invoice errors are small, a total that does not add up, a GSTIN with a typo. Catch them before they reach the books.

A simulated demo for checking GST invoices before they are posted. Enter the subtotal, tax, total and GSTIN, and the invoice either passes as ready for export or lands in an exception queue with the reason named.

🚀 **Live Interactive Demo:** [Launch App](https://gstinvoice.productbyronee.me)  
🌐 **Full Executive Portfolio:** [productbyronee.me](https://productbyronee.me)

![GST Invoice Desk Agent home screen, labelled simulated demo and enquiry only, with the pilot offer below the hero](docs/preview-desktop.jpg)

![Phone preview](docs/preview-phone.jpg)

## Who it is for

CA firms and SMB finance teams in India who receive invoices in volume and want the obvious errors separated from the clean documents before a person reviews them.

## What it does

- Checks that subtotal plus tax matches the invoice total, allowing a small rounding difference.
- Checks the GSTIN against the standard 15 character format, state code, PAN pattern and checksum character position.
- Returns a plain verdict, valid and ready for a Tally-ready CSV, or an exception with each problem listed for human review.
- Shows the pilot workflow end to end, invoices in from email or drive, fields extracted and validated, exceptions queued with reasons, then export with an audit log per document.
- Keeps the enquiry form honest for a demo, entries save in your browser only, and the admin inbox can export them as JSON.

## What to try first

1. Run the sample invoice as it is, then change the total and watch it move to the exception queue.
2. Break the GSTIN format, a letter in the state code is enough, and check the reason given.
3. Read the pilot offer and kill criteria, they set the accuracy bar a real pilot would have to clear.

## Status

Simulated demo, enquiry only. No payments, no uploads, no document extraction and no Tally export in this demo, and nothing you type leaves your browser. The GSTIN check is a format check only, it does not verify that a registration is active or correct. This is a workflow demo, not tax advice, confirm treatment with your CA.

Amounts in the demo are checked between 0 and 10,00,000. Empty, negative, over-limit, all-zero and tax-over-subtotal entries are limited or sent to the exception queue with a plain explanation, and GSTIN problems (length, spaces, format, state code) are named. Light and dark themes both meet WCAG AA, the choice is saved, and the page works from 320px to 2560px with no overlap.

## Run locally

```bash
npm run serve
# open http://localhost:8805
npm test
```

## Tech stack

Plain HTML, CSS and JavaScript modules, no build step and no dependencies. Validation logic sits in `src/logic.js` with tests in `tests/logic.test.mjs`.

## Contributing

Issues and suggestions are welcome. Keep changes focused, run `npm test`, and never commit secrets or real invoice data. There is no CONTRIBUTING file in this repository yet.

## Licence

No licence is stated in this repository. The code is public to read and evaluate, but no reuse rights are granted until a licence is added.
