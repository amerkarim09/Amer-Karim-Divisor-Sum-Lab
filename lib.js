(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.Divisors=factory();}(typeof self!=='undefined'?self:this,function(){
'use strict';const limit=1000000;
function parse(raw){const s=String(raw).trim().replace(/[٠-٩۰-۹]/g,c=>String(c.charCodeAt(0)-(c.charCodeAt(0)<1776?1632:1776)));if(!/^\d{1,7}$/.test(s)||Number(s)<1||Number(s)>limit)throw Error('أدخل عددًا صحيحًا بين 1 و1000000.');return Number(s);}
function proper(n){const a=[],b=[];for(let d=1;d*d<=n;d++){if(n%d!==0)continue;const q=n/d;if(d<n)a.push(d);if(q!==d&&q<n)b.push(q);}return a.concat(b.reverse());}
function analyse(n){n=parse(n);const divisors=proper(n),sum=divisors.reduce((a,b)=>a+b,0),kind=sum===n?'perfect':(sum>n?'abundant':'deficient');const partnerChecked=sum>0&&sum<=limit&&sum!==n,otherSum=partnerChecked?proper(sum).reduce((a,b)=>a+b,0):null;return {n,divisors,sum,kind,partnerChecked,otherSum,amicable:partnerChecked&&otherSum===n,overRange:sum>limit};}
return {analyse};
}));
