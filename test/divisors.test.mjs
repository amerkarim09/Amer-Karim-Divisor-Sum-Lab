import test from 'node:test';import assert from 'node:assert/strict';import vm from 'node:vm';import {readFileSync} from 'node:fs';import D from '../lib.js';const a=D.analyse;
test('one has no proper divisors',()=>{const r=a(1);assert.deepEqual(r.divisors,[]);assert.equal(r.sum,0);assert.equal(r.kind,'deficient');});
test('prime and square avoid duplicated divisor',()=>{assert.deepEqual(a(13).divisors,[1]);assert.deepEqual(a(36).divisors,[1,2,3,4,6,9,12,18]);});
test('perfect, abundant, deficient',()=>{assert.equal(a(28).kind,'perfect');assert.equal(a(28).amicable,false);assert.equal(a(12).kind,'abundant');assert.equal(a(15).kind,'deficient');});
test('amicable pair works in both directions',()=>{assert.equal(a(220).sum,284);assert.equal(a(284).sum,220);assert.equal(a(220).amicable,true);assert.equal(a(284).amicable,true);assert.equal(a(12).amicable,false);});
test('Arabic and Persian digits',()=>assert.equal(a('٢۲٠').n,220));
test('out of range cases and bounded partner',()=>{for(const s of [0,-3,'','5.3','a',1000001])assert.throws(()=>a(s),/1000000/);assert.equal(a(1000000).overRange,true);assert.equal(a(1000000).partnerChecked,false);});
test('matches independent enumeration for small n',()=>{for(let n=1;n<110;n++)assert.deepEqual(a(n).divisors,Array.from({length:n-1},(_,i)=>i+1).filter(i=>n%i===0));});
test('library browser wiring',()=>{const c={};c.self=c;vm.runInNewContext(readFileSync(new URL('../lib.js',import.meta.url),'utf8'),c);assert.equal(c.Divisors.analyse(220).sum,284);const h=readFileSync(new URL('../index.html',import.meta.url),'utf8');assert.match(h,/src="lib\.js\?v=1"/);assert.match(h,/Divisors\.analyse/);const ids=[...h.matchAll(/\sid="([^"]+)"/g)].map(x=>x[1]);assert.equal(ids.length,new Set(ids).size);});
