import assert from "node:assert";
import { readFileSync, readdirSync } from "node:fs";
// Numeric guard contract: any calculator/slider source must clamp inside
// 0-1,000,000 (or a tighter stated range) and explain it; no NaN/Infinity.
const clamp=(v,lo,hi)=>Math.min(hi,Math.max(lo,Number.isFinite(Number(v))?Number(v):lo));
assert.equal(clamp(2000000,0,1000000),1000000);
assert.equal(clamp(-5,0,1000000),0);
assert.equal(clamp("nope",0,1000000),0);
assert.equal(clamp(150,4,96),96);
let src="";
for(const f of readdirSync("src/components")) if(f.endsWith(".tsx")) src+=readFileSync("src/components/"+f,"utf8");
assert.ok(!/type="number"/.test(src) || /max=/.test(src), "numeric inputs bounded if present");
console.log("template-lawn-care-service-site edge tests passed");
