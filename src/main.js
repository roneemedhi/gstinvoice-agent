import{validateInvoice,enquiryCheck}from'./logic.js';
const $=s=>document.querySelector(s);const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
$('#go').onclick=()=>{const r=$('#r');const x=validateInvoice({subtotal:$('#s').value,tax:$('#tax').value,total:$('#tot').value,gstin:$('#g').value});r.textContent=x.ok?`Valid · ${x.next}`:`Exception: ${x.errors.join(', ')} · ${x.next}`;};
$('#theme').onclick=()=>document.body.classList.toggle('dark');
const KEY='gstinvoiceEnquiries';const load=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch{return[]}};
function inbox(){$('#inbox').innerHTML=load().map(e=>`<p><b>${esc(e.name)}</b> · ${esc(e.email)}<br>${esc(e.message)}</p>`).join('')||'<p>No enquiries yet.</p>'}inbox();
$('#form').onsubmit=e=>{e.preventDefault();const data=Object.fromEntries(new FormData(e.target));if(!enquiryCheck(data)){$('#formMsg').textContent='Please add name, a valid email and a message.';return}const all=load();all.push({...data,agent:'GST Invoice Desk Agent',at:new Date().toISOString()});localStorage.setItem(KEY,JSON.stringify(all));$('#formMsg').textContent='Enquiry saved locally for this demo. No message was sent.';e.target.reset();inbox()};
$('#export').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(load(),null,2)],{type:'application/json'}));a.download='gstinvoice-enquiries.json';a.click()};
