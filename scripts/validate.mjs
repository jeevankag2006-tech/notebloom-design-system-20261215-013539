import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const manifest = JSON.parse(read('manifest.json'));
assert.equal(manifest.main, 'code.js');
assert.ok(manifest.editorType.includes('figma'));
execFileSync(process.execPath, ['--check', new URL('../code.js', import.meta.url).pathname], {stdio:'inherit'});
const rows = read('tokens.csv').trim().split(/\r?\n/).slice(1);
const count = prefix => rows.filter(row => row.startsWith(prefix + '/')).length;
const colors = rows.filter(row => /,color,/.test(row));
assert.equal(colors.length, 20);
assert.equal(count('type'), 8);
assert.equal(count('space'), 8);
assert.equal(count('radius'), 5);
assert.equal(count('shadow'), 2);
const rgb = hex => hex.match(/../g).map(v => parseInt(v,16)/255);
const luminance = hex => rgb(hex).map(v=>v<=0.04045?v/12.92:((v+0.055)/1.055)**2.4).reduce((sum,v,i)=>sum+v*[0.2126,0.7152,0.0722][i],0);
for (const [fg,bg] of [['FFFFFF','4338CA'],['FFFFFF','0F766E'],['17171F','FFFFFF'],['555566','FFFFFF'],['C0392B','FDECEA']]) {
  const a=luminance(fg), b=luminance(bg);
  const contrast=(Math.max(a,b)+0.05)/(Math.min(a,b)+0.05);
  console.log('#'+fg+' / #'+bg+': '+contrast.toFixed(2)+':1');
  assert.ok(contrast>=4.5, 'Normal-text contrast below AA threshold');
}
console.log('Source checks passed. Figma runtime verification remains manual.');
