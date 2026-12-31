import assert from "node:assert";
import { clampNumber, sanitizeAmount, gstinCheck, validateInvoice, sanitizeEnquiries } from "../src/logic.js";
assert.equal(clampNumber(-50), 0); assert.equal(clampNumber(2000000), 1000000);
assert.equal(clampNumber(NaN), 0); assert.equal(clampNumber(Infinity), 0); assert.equal(clampNumber("x"), 0);
assert.equal(sanitizeAmount("", "Subtotal").value, 0);
assert.ok(sanitizeAmount("", "Subtotal").error);
assert.equal(sanitizeAmount(-50, "Tax").value, 0);
assert.equal(sanitizeAmount(2000000, "Total").value, 1000000);
assert.ok(sanitizeAmount(2000000, "Total").note.includes("10,00,000"));
// Old bug: NaN/empty/negative/huge passed as valid. Now exceptions.
assert.equal(validateInvoice({subtotal:"",tax:"",total:"",gstin:"29ABCDE1234F1Z5"}).ok, false);
assert.equal(validateInvoice({subtotal:-100,tax:-18,total:-118,gstin:"29ABCDE1234F1Z5"}).ok, false);
assert.equal(validateInvoice({subtotal:2000000,tax:0,total:2000000,gstin:"29ABCDE1234F1Z5"}).ok, false);
assert.equal(validateInvoice({subtotal:0,tax:0,total:0,gstin:"29ABCDE1234F1Z5"}).ok, false);
assert.ok(validateInvoice({subtotal:0,tax:0,total:0,gstin:"29ABCDE1234F1Z5"}).errors.includes("All amounts are zero"));
assert.equal(validateInvoice({subtotal:100,tax:180,total:280,gstin:"29ABCDE1234F1Z5"}).ok, false);
assert.equal(validateInvoice({subtotal:10000,tax:1800,total:11800,gstin:"29ABCDE1234F1Z5"}).ok, true);
assert.equal(validateInvoice({subtotal:100,tax:18,total:118.5,gstin:"29abcde1234f1z5"}).ok, true);
// GSTIN honest format handling
assert.equal(gstinCheck("29ABCDE1234F1Z5").ok, true);
assert.equal(gstinCheck("").ok, false);
assert.equal(gstinCheck("29ABCDE1234F1Z").ok, false);
assert.ok(gstinCheck("29ABCDE1234F1Z").note.includes("14 characters"));
assert.equal(gstinCheck("29 ABCDE1234F1Z5").ok, false);
assert.equal(gstinCheck("99ABCDE1234F1Z5").ok, false);
assert.ok(gstinCheck("99ABCDE1234F1Z5").note.includes("state code"));
assert.equal(gstinCheck("29ABCDE1234F1Z5").note.includes("format check only"), true);
assert.deepEqual(validateInvoice({subtotal:100,tax:18,total:118,gstin:"bad"}).errors, ["GSTIN format"]);
// Stored enquiries repaired, never crash
assert.deepEqual(sanitizeEnquiries("nope"), []);
assert.deepEqual(sanitizeEnquiries([null, 5, {name:1,email:null,message:"x".repeat(5000)}])[0].message.length, 2000);
assert.equal(sanitizeEnquiries(Array(500).fill({name:"A",email:"a@b.co",message:"hi"})).length, 100);
console.log("gstinvoice-agent edge tests passed");
