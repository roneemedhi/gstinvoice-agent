export const MAX_AMOUNT = 1000000;
export function clampNumber(value, min = 0, max = MAX_AMOUNT) {
  const n = Number(value);
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, n));
}
// Sanitise one amount honestly: report what was wrong instead of silently
// passing NaN, negatives or huge values as valid (the old check did).
export function sanitizeAmount(value, label) {
  const raw = typeof value === 'string' ? value.trim() : value;
  if (raw === '' || raw === null || raw === undefined || !Number.isFinite(Number(raw))) {
    return { value: 0, error: `${label} must be a number`, note: `${label} was empty or not a number, so it was treated as 0. Enter an amount between 0 and 10,00,000.` };
  }
  const n = Number(raw);
  if (n < 0) return { value: 0, error: `${label} cannot be negative`, note: `${label} was negative, so it was limited to 0. Invoice amounts cannot be below 0 in this demo.` };
  if (n > MAX_AMOUNT) return { value: MAX_AMOUNT, error: `${label} is over the demo limit`, note: `${label} was over 10,00,000, so it was limited to 10,00,000 for this demo. Split larger invoices or check the amount.` };
  return { value: n, error: null, note: null };
}
export function gstinCheck(gstin) {
  const g = String(gstin ?? '').trim().toUpperCase();
  if (!g) return { ok: false, value: g, note: 'GSTIN is empty. Enter the 15 character GSTIN from the invoice.' };
  if (/[\s-]/.test(g)) return { ok: false, value: g, note: 'GSTIN has spaces or hyphens. Enter all 15 characters together, with no gaps.' };
  if (g.length !== 15) return { ok: false, value: g, note: `GSTIN is ${g.length} characters, it should be exactly 15.` };
  if (!/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][0-9A-Z]Z[0-9A-Z]$/.test(g)) {
    return { ok: false, value: g, note: 'GSTIN format does not match: 2 digit state code, 5 letters, 4 digits, 1 letter, 1 character, Z, then 1 character.' };
  }
  const state = Number(g.slice(0, 2));
  if (!((state >= 1 && state <= 38) || state === 97)) {
    return { ok: false, value: g, note: `GSTIN state code ${g.slice(0, 2)} is not a recognised GST state code (01 to 38, or 97).` };
  }
  return { ok: true, value: g, note: 'GSTIN format looks right. This is a format check only, it does not verify the registration is active or that the checksum is correct.' };
}
export function validateInvoice({ subtotal, tax, total, gstin } = {}) {
  const errors = [], notes = [];
  const s = sanitizeAmount(subtotal, 'Subtotal'), t = sanitizeAmount(tax, 'Tax'), tot = sanitizeAmount(total, 'Total');
  for (const a of [s, t, tot]) { if (a.error) errors.push(a.error); if (a.note) notes.push(a.note); }
  const values = { subtotal: s.value, tax: t.value, total: tot.value };
  if (!errors.length) {
    if (values.subtotal === 0 && values.tax === 0 && values.total === 0) {
      errors.push('All amounts are zero');
      notes.push('Subtotal, tax and total are all 0. Check the invoice amounts, a zero invoice needs a human to confirm it is intentional.');
    } else if (values.tax > values.subtotal && values.subtotal >= 0) {
      errors.push('Tax is more than the subtotal');
      notes.push('Tax is more than the subtotal, which would mean a GST rate over 100%. Check the tax amount and rate.');
    }
    if (Math.abs(values.subtotal + values.tax - values.total) > 1) {
      errors.push('Total mismatch');
      notes.push(`Subtotal plus tax is ${values.subtotal + values.tax}, but the total entered is ${values.total}. They should match within 1 rupee of rounding.`);
    }
  }
  const g = gstinCheck(gstin);
  if (!g.ok) errors.push('GSTIN format');
  notes.push(g.note);
  return { ok: !errors.length, errors, notes, values, gstin: g.value,
    next: !errors.length ? 'Ready for Tally-ready CSV' : 'Exception queue for human review' };
}
export function enquiryCheck(e) {
  if (!e || typeof e !== 'object') return false;
  const name = String(e.name ?? '').trim(), email = String(e.email ?? '').trim(), message = String(e.message ?? '').trim();
  return Boolean(name && name.length <= 100 && email.length <= 254 &&
    /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) && message && message.length <= 2000);
}
export function sanitizeEnquiries(list) {
  if (!Array.isArray(list)) return [];
  return list.filter((e) => e && typeof e === 'object').slice(-100).map((e) => ({
    name: String(e.name ?? '').slice(0, 100), email: String(e.email ?? '').slice(0, 254),
    message: String(e.message ?? '').slice(0, 2000), agent: String(e.agent ?? '').slice(0, 100),
    at: String(e.at ?? '').slice(0, 40),
  })).filter((e) => e.name || e.email || e.message);
}
