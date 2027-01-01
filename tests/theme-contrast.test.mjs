import assert from "node:assert";
function lum(hex){const c=hex.replace('#','').match(/../g).map(v=>{v=parseInt(v,16)/255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)});return 0.2126*c[0]+0.7152*c[1]+0.0722*c[2]}
function ratio(a,b){const x=lum(a),y=lum(b);return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05)}
const pairs=[["#2F4A3A","#F6F1E7"],["#ffffff","#47634D"],["#374151","#ffffff"],["#1A1A1A","#F7F5F0"],
["#ffffff","#1E4D2B"],["#ffffff","#356B27"],["#16211B","#FAF8F3"],["#FAF8F3","#96431F"],
["#F0B48F","#16211B"],["#0E0E0E","#FBF8F2"],["#ffffff","#0052FF"],["#C93A2A","#FBF8F2"],
["#f4f6f2","#101512"],["#eef3ec","#1b221d"],["#a7d7a1","#1b221d"],["#ffb59d","#1b221d"],["#9dbdff","#1b221d"]];
for(const [fg,bg] of pairs) assert.ok(ratio(fg,bg)>=4.5,`${fg} on ${bg} = ${ratio(fg,bg).toFixed(2)}`);
console.log("template-lawn-care-service-site theme contrast tests passed");
