const fs=require('fs'),assert=require('assert/strict')
const src=fs.readFileSync('main.js','utf8')
const edits=new Function('require','module',src+'\nreturn edits')(()=>({Plugin:class{}}),{})
function convert(s){for(const c of edits(s).reverse()) s=s.slice(0,c.from)+c.text+s.slice(c.to);return s}
const x='\\(x\\)'
for(const s of ['`'+x+'`','```js\n'+x+'\n```','---\na: '+x+'\n---','$'+x+'$','$$\n'+x+'\n$$','<!--'+x+'-->','\\[oops'])assert.equal(convert(s),s)
assert.equal(convert('\\\\[ z \\\\]'),'$$z$$')
assert.equal(convert('\\[\nA\n\\]'),'$$\nA\n$$')
assert.equal(convert(x),"$x$"); assert.equal(edits(convert(x)).length,0)
