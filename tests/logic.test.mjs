import assert from'node:assert';import{validateInvoice,enquiryCheck}from'../src/logic.js';
assert.equal(validateInvoice({subtotal:100,tax:18,total:118,gstin:'29ABCDE1234F1Z5'}).ok,true);assert.equal(validateInvoice({subtotal:100,tax:18,total:999,gstin:'bad'}).ok,false);assert.deepEqual(validateInvoice({subtotal:100,tax:18,total:118,gstin:'bad'}).errors,['GSTIN format']);
assert.equal(enquiryCheck({name:'A',email:'a@b.co',message:'hi'}),true);assert.equal(enquiryCheck({name:'A',email:'nope',message:'hi'}),false);
console.log('gstinvoice tests pass');
