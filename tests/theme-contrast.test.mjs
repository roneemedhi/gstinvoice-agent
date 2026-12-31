import assert from "node:assert";
// WCAG AA contrast for the semantic pairs used in both themes.
function lum(hex) {
  const c = hex.replace('#','').match(/../g).map((v) => { v = parseInt(v,16)/255;
    return v <= 0.03928 ? v/12.92 : Math.pow((v+0.055)/1.055, 2.4); });
  return 0.2126*c[0] + 0.7152*c[1] + 0.0722*c[2];
}
function ratio(a,b) { const x=lum(a), y=lum(b); return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05); }
const pairs = [
  ["#17202a", "#fff5f5"],
  ["#17202a", "#ffffff"],
  ["#5b3a3a", "#fff5f5"],
  ["#5b3a3a", "#ffffff"],
  ["#b91c1c", "#fff5f5"],
  ["#b91c1c", "#ffffff"],
  ["#ffffff", "#b91c1c"],
  ["#fff1f1", "#1f0a0a"],
  ["#fff1f1", "#2d1414"],
  ["#f0c9c9", "#1f0a0a"],
  ["#f0c9c9", "#2d1414"],
  ["#fca5a5", "#1f0a0a"],
  ["#fca5a5", "#2d1414"],
  ["#2a0a0a", "#f87171"]
];
for (const [fg,bg] of pairs) assert.ok(ratio(fg,bg) >= 4.5, `${fg} on ${bg} = ${ratio(fg,bg).toFixed(2)}`);
console.log("gstinvoice-agent theme contrast tests passed");
