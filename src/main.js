import { validateInvoice, enquiryCheck, sanitizeEnquiries } from './logic.js';
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Theme toggle: theme.js set data-theme before paint; keep button in sync.
const themeBtn = $('#theme');
function syncTheme() {
  const dark = document.documentElement.dataset.theme === 'dark';
  themeBtn.textContent = dark ? 'Light' : 'Dark';
  themeBtn.setAttribute('aria-pressed', String(dark));
  themeBtn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
}
themeBtn.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  document.documentElement.style.colorScheme = next;
  try { localStorage.setItem('gstinvoice-agent:theme', next); } catch (e) {}
  syncTheme();
});
syncTheme();
$('#go').addEventListener('click', () => {
  const x = validateInvoice({ subtotal: $('#s').value, tax: $('#tax').value, total: $('#tot').value, gstin: $('#g').value });
  // Show the limited values back so the user sees what was actually checked.
  $('#s').value = x.values.subtotal; $('#tax').value = x.values.tax; $('#tot').value = x.values.total;
  $('#r').textContent = x.ok ? `Valid · ${x.next}` : `Exception: ${x.errors.join(', ')} · ${x.next}`;
  $('#note').textContent = x.notes.join(' ');
});
const KEY = 'gstinvoiceEnquiries';
const load = () => { try { return sanitizeEnquiries(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch { return []; } };
function inbox() {
  $('#inbox').innerHTML = load().map((e) => `<p><b>${esc(e.name)}</b> · ${esc(e.email)}<br>${esc(e.message)}</p>`).join('') || '<p>No enquiries yet.</p>';
}
inbox();
$('#form').addEventListener('submit', (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));
  if (!enquiryCheck(data)) { $('#formMsg').textContent = 'Please add a name, a valid email and a message (message up to 2,000 characters).'; return; }
  const all = load();
  all.push({ name: String(data.name).trim().slice(0, 100), email: String(data.email).trim().slice(0, 254),
    message: String(data.message).trim().slice(0, 2000), agent: 'GST Invoice Desk Agent', at: new Date().toISOString() });
  try { localStorage.setItem(KEY, JSON.stringify(sanitizeEnquiries(all))); } catch (err) {}
  $('#formMsg').textContent = 'Enquiry saved locally for this demo. No message was sent.';
  e.target.reset(); inbox();
});
$('#export').addEventListener('click', () => {
  const url = URL.createObjectURL(new Blob([JSON.stringify(load(), null, 2)], { type: 'application/json' }));
  const a = document.createElement('a'); a.href = url; a.download = 'gstinvoice-enquiries.json'; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
