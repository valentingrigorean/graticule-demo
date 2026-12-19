(function dartProgram(){function copyProperties(a,b){var t=Object.keys(a)
for(var s=0;s<t.length;s++){var r=t[s]
b[r]=a[r]}}function mixinPropertiesHard(a,b){var t=Object.keys(a)
for(var s=0;s<t.length;s++){var r=t[s]
if(!b.hasOwnProperty(r)){b[r]=a[r]}}}function mixinPropertiesEasy(a,b){Object.assign(b,a)}var z=function(){var t=function(){}
t.prototype={p:{}}
var s=new t()
if(!(Object.getPrototypeOf(s)&&Object.getPrototypeOf(s).p===t.prototype.p))return false
try{if(typeof navigator!="undefined"&&typeof navigator.userAgent=="string"&&navigator.userAgent.indexOf("Chrome/")>=0)return true
if(typeof version=="function"&&version.length==0){var r=version()
if(/^\d+\.\d+\.\d+\.\d+$/.test(r))return true}}catch(q){}return false}()
function inherit(a,b){a.prototype.constructor=a
a.prototype["$i"+a.name]=a
if(b!=null){if(z){Object.setPrototypeOf(a.prototype,b.prototype)
return}var t=Object.create(b.prototype)
copyProperties(a.prototype,t)
a.prototype=t}}function inheritMany(a,b){for(var t=0;t<b.length;t++){inherit(b[t],a)}}function mixinEasy(a,b){mixinPropertiesEasy(b.prototype,a.prototype)
a.prototype.constructor=a}function mixinHard(a,b){mixinPropertiesHard(b.prototype,a.prototype)
a.prototype.constructor=a}function lazy(a,b,c,d){var t=a
a[b]=t
a[c]=function(){if(a[b]===t){a[b]=d()}a[c]=function(){return this[b]}
return a[b]}}function lazyFinal(a,b,c,d){var t=a
a[b]=t
a[c]=function(){if(a[b]===t){var s=d()
if(a[b]!==t){A.fr(b)}a[b]=s}var r=a[b]
a[c]=function(){return r}
return r}}function makeConstList(a,b){if(b!=null)A.u(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var t=0;t<a.length;++t){convertToFastObject(a[t])}}var y=0
function instanceTearOffGetter(a,b){var t=null
return a?function(c){if(t===null)t=A.cG(b)
return new t(c,this)}:function(){if(t===null)t=A.cG(b)
return new t(this,null)}}function staticTearOffGetter(a){var t=null
return function(){if(t===null)t=A.cG(a).prototype
return t}}var x=0
function tearOffParameters(a,b,c,d,e,f,g,h,i,j){if(typeof h=="number"){h+=x}return{co:a,iS:b,iI:c,rC:d,dV:e,cs:f,fs:g,fT:h,aI:i||0,nDA:j}}function installStaticTearOff(a,b,c,d,e,f,g,h){var t=tearOffParameters(a,true,false,c,d,e,f,g,h,false)
var s=staticTearOffGetter(t)
a[b]=s}function installInstanceTearOff(a,b,c,d,e,f,g,h,i,j){c=!!c
var t=tearOffParameters(a,false,c,d,e,f,g,h,i,!!j)
var s=instanceTearOffGetter(c,t)
a[b]=s}function setOrUpdateInterceptorsByTag(a){var t=v.interceptorsByTag
if(!t){v.interceptorsByTag=a
return}copyProperties(a,t)}function setOrUpdateLeafTags(a){var t=v.leafTags
if(!t){v.leafTags=a
return}copyProperties(a,t)}function updateTypes(a){var t=v.types
var s=t.length
t.push.apply(t,a)
return s}function updateHolder(a,b){copyProperties(b,a)
return a}var hunkHelpers=function(){var t=function(a,b,c,d,e){return function(f,g,h,i){return installInstanceTearOff(f,g,a,b,c,d,[h],i,e,false)}},s=function(a,b,c,d){return function(e,f,g,h){return installStaticTearOff(e,f,a,b,c,[g],h,d)}}
return{inherit:inherit,inheritMany:inheritMany,mixin:mixinEasy,mixinHard:mixinHard,installStaticTearOff:installStaticTearOff,installInstanceTearOff:installInstanceTearOff,_instance_0u:t(0,0,null,["$0"],0),_instance_1u:t(0,1,null,["$1"],0),_instance_2u:t(0,2,null,["$2"],0),_instance_0i:t(1,0,null,["$0"],0),_instance_1i:t(1,1,null,["$1"],0),_instance_2i:t(1,2,null,["$2"],0),_static_0:s(0,null,["$0"],0),_static_1:s(1,null,["$1"],0),_static_2:s(2,null,["$2"],0),makeConstList:makeConstList,lazy:lazy,lazyFinal:lazyFinal,updateHolder:updateHolder,convertToFastObject:convertToFastObject,updateTypes:updateTypes,setOrUpdateInterceptorsByTag:setOrUpdateInterceptorsByTag,setOrUpdateLeafTags:setOrUpdateLeafTags}}()
function initializeDeferredHunk(a){x=v.types.length
a(hunkHelpers,v,w,$)}var J={
cK(a,b,c,d){return{i:a,p:b,e:c,x:d}},
ch(a){var t,s,r,q,p,o="_$dart_js",n=a[v.dispatchPropertyName]
if(n==null)if($.cI==null){A.fg()
n=a[v.dispatchPropertyName]}if(n!=null){t=n.p
if(!1===t)return n.i
if(!0===t)return a
s=Object.getPrototypeOf(a)
if(t===s)return n.i
if(n.e===s)throw A.h(A.d3("Return interceptor for "+A.m(t(a,n))))}r=a.constructor
if(r==null)q=null
else{p=$.c6
if(p==null)p=$.c6=A.cg(o)
q=r[p]}if(q!=null)return q
q=A.fl(a)
if(q!=null)return q
if(typeof a=="function")return B.r
t=Object.getPrototypeOf(a)
if(t==null)return B.i
if(t===Object.prototype)return B.i
if(typeof r=="function"){p=$.c6
if(p==null)p=$.c6=A.cg(o)
Object.defineProperty(r,p,{value:B.e,enumerable:false,writable:true,configurable:true})
return B.e}return B.e},
cV(a,b){if(a<0||a>4294967295)throw A.h(A.bF(a,0,4294967295,"length",null))
return J.e7(new Array(a),b)},
cW(a,b){if(a<0)throw A.h(A.cp("Length must be a non-negative integer: "+a))
return A.u(new Array(a),b.i("n<0>"))},
e7(a,b){var t=A.u(a,b.i("n<0>"))
t.$flags=1
return t},
ab(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.aA.prototype
return J.bs.prototype}if(typeof a=="string")return J.aD.prototype
if(a==null)return J.aB.prototype
if(typeof a=="boolean")return J.br.prototype
if(Array.isArray(a))return J.n.prototype
if(typeof a!="object"){if(typeof a=="function")return J.K.prototype
if(typeof a=="symbol")return J.al.prototype
if(typeof a=="bigint")return J.ak.prototype
return a}if(a instanceof A.l)return a
return J.ch(a)},
cH(a){if(typeof a=="string")return J.aD.prototype
if(a==null)return a
if(Array.isArray(a))return J.n.prototype
if(typeof a!="object"){if(typeof a=="function")return J.K.prototype
if(typeof a=="symbol")return J.al.prototype
if(typeof a=="bigint")return J.ak.prototype
return a}if(a instanceof A.l)return a
return J.ch(a)},
bg(a){if(a==null)return a
if(Array.isArray(a))return J.n.prototype
if(typeof a!="object"){if(typeof a=="function")return J.K.prototype
if(typeof a=="symbol")return J.al.prototype
if(typeof a=="bigint")return J.ak.prototype
return a}if(a instanceof A.l)return a
return J.ch(a)},
fb(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.K.prototype
if(typeof a=="symbol")return J.al.prototype
if(typeof a=="bigint")return J.ak.prototype
return a}if(a instanceof A.l)return a
return J.ch(a)},
bR(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.ab(a).D(a,b)},
dP(a,b){if(typeof b==="number")if(Array.isArray(a)||A.fj(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.bg(a).q(a,b)},
dQ(a,b,c){return J.bg(a).m(a,b,c)},
dR(a,b,c){return J.fb(a).Z(a,b,c)},
co(a,b){return J.bg(a).C(a,b)},
J(a){return J.ab(a).gn(a)},
as(a){return J.bg(a).gu(a)},
af(a){return J.cH(a).gj(a)},
dS(a){return J.ab(a).gp(a)},
dT(a,b,c,d,e){return J.bg(a).v(a,b,c,d,e)},
bj(a,b){return J.bg(a).A(a,b)},
at(a){return J.ab(a).h(a)},
bp:function bp(){},
br:function br(){},
aB:function aB(){},
aE:function aE(){},
S:function S(){},
bC:function bC(){},
aY:function aY(){},
K:function K(){},
ak:function ak(){},
al:function al(){},
n:function n(a){this.$ti=a},
bq:function bq(){},
bU:function bU(a){this.$ti=a},
av:function av(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
aC:function aC(){},
aA:function aA(){},
bs:function bs(){},
aD:function aD(){}},A={ct:function ct(){},
cq(a,b,c){if(u.X.b(a))return new A.b0(a,b.i("@<0>").G(c).i("b0<1,2>"))
return new A.a0(a,b.i("@<0>").G(c).i("a0<1,2>"))},
M(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
c3(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
cJ(a){var t,s
for(t=$.B.length,s=0;s<t;++s)if(a===$.B[s])return!0
return!1},
c2(a,b,c,d){A.H(b,"start")
return new A.aW(a,b,c,d.i("aW<0>"))},
ee(a,b,c){var t="count"
if(u.X.b(a)){A.au(b,t,u.S)
A.H(b,t)
return new A.ai(a,b,c.i("ai<0>"))}A.au(b,t,u.S)
A.H(b,t)
return new A.L(a,b,c.i("L<0>"))},
e1(a,b,c){return new A.ah(a,b,c.i("ah<0>"))},
cS(){return new A.an("No element")},
cT(){return new A.an("Too few elements")},
X:function X(){},
aw:function aw(a,b){this.a=a
this.$ti=b},
a0:function a0(a,b){this.a=a
this.$ti=b},
b0:function b0(a,b){this.a=a
this.$ti=b},
b_:function b_(){},
ax:function ax(a,b){this.a=a
this.$ti=b},
bu:function bu(a){this.a=a},
c0:function c0(){},
d:function d(){},
aG:function aG(){},
aW:function aW(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
a3:function a3(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
L:function L(a,b,c){this.a=a
this.b=b
this.$ti=c},
ai:function ai(a,b,c){this.a=a
this.b=b
this.$ti=c},
aU:function aU(a,b,c){this.a=a
this.b=b
this.$ti=c},
a1:function a1(a,b,c){this.a=a
this.b=b
this.$ti=c},
ah:function ah(a,b,c){this.a=a
this.b=b
this.$ti=c},
a2:function a2(a,b,c){var _=this
_.a=a
_.b=b
_.c=-1
_.$ti=c},
x:function x(){},
bd:function bd(){},
dC(a){var t=A.dB(a)
if(t!=null)return t
return"minified:"+a},
fj(a,b){var t
if(b!=null){t=b.x
if(t!=null)return t}return u.p.b(a)},
m(a){var t
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
t=J.at(a)
return t},
bD(a){var t,s=$.cZ
if(s==null)s=$.cZ=Symbol("identityHashCode")
t=a[s]
if(t==null){t=Math.random()*0x3fffffff|0
a[s]=t}return t},
bE(a){var t,s,r,q
if(a instanceof A.l)return A.A(A.P(a),null)
t=J.ab(a)
if(t===B.p||t===B.t||u.o.b(a)){s=B.f(a)
if(s!=="Object"&&s!=="")return s
r=a.constructor
if(typeof r=="function"){q=r.name
if(typeof q=="string"&&q!=="Object"&&q!=="")return q}}return A.A(A.P(a),null)},
d_(a){var t,s,r
if(a==null||typeof a=="number"||A.cE(a))return J.at(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.R)return a.h(0)
if(a instanceof A.E)return a.Y(!0)
t=$.dO()
for(s=0;s<1;++s){r=t[s].ao(a)
if(r!=null)return r}return"Instance of '"+A.bE(a)+"'"},
b(a,b){if(a==null)J.af(a)
throw A.h(A.cd(a,b))},
cd(a,b){var t,s="index"
if(!A.dr(b))return new A.Q(!0,b,s,null)
t=J.af(a)
if(b<0||b>=t)return A.cs(b,t,a,s)
return new A.aO(null,null,!0,b,s,"Value not in range")},
f8(a){return new A.Q(!0,a,null,null)},
h(a){return A.v(a,new Error())},
v(a,b){var t
if(a==null)a=new A.aX()
b.dartException=a
t=A.fs
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:t})
b.name=""}else b.toString=t
return b},
fs(){return J.at(this.dartException)},
bi(a,b){throw A.v(a,b==null?new Error():b)},
y(a,b,c){var t
if(b==null)b=0
if(c==null)c=0
t=Error()
A.bi(A.eH(a,b,c),t)},
eH(a,b,c){var t,s,r,q,p,o,n,m,l
if(typeof b=="string")t=b
else{s="[]=;add;removeWhere;retainWhere;removeRange;setRange;setInt8;setInt16;setInt32;setUint8;setUint16;setUint32;setFloat32;setFloat64".split(";")
r=s.length
q=b
if(q>r){c=q/r|0
q%=r}t=s[q]}p=typeof c=="string"?c:"modify;remove from;add to".split(";")[c]
o=u.j.b(a)?"list":"ByteData"
n=a.$flags|0
m="a "
if((n&4)!==0)l="constant "
else if((n&2)!==0){l="unmodifiable "
m="an "}else l=(n&1)!==0?"fixed-length ":""
return new A.aZ("'"+t+"': Cannot "+p+" "+m+l+o)},
bh(a){throw A.h(A.bS(a))},
N(a){var t,s,r,q,p,o
a=A.fp(a.replace(String({}),"$receiver$"))
t=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(t==null)t=A.u([],u.s)
s=t.indexOf("\\$arguments\\$")
r=t.indexOf("\\$argumentsExpr\\$")
q=t.indexOf("\\$expr\\$")
p=t.indexOf("\\$method\\$")
o=t.indexOf("\\$receiver\\$")
return new A.c4(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),s,r,q,p,o)},
c5(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(t){return t.message}}(a)},
d2(a){return function($expr$){try{$expr$.$method$}catch(t){return t.message}}(a)},
cu(a,b){var t=b==null,s=t?null:b.method
return new A.bt(a,s,t?null:b.receiver)},
ft(a){if(a==null)return new A.bX(a)
if(typeof a!=="object")return a
if("dartException" in a)return A.ae(a,a.dartException)
return A.f6(a)},
ae(a,b){if(u.C.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
f6(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
if(!("message" in a))return a
t=a.message
if("number" in a&&typeof a.number=="number"){s=a.number
r=s&65535
if((B.b.ag(s,16)&8191)===10)switch(r){case 438:return A.ae(a,A.cu(A.m(t)+" (Error "+r+")",null))
case 445:case 5007:A.m(t)
return A.ae(a,new A.aN())}}if(a instanceof TypeError){q=$.dE()
p=$.dF()
o=$.dG()
n=$.dH()
m=$.dK()
l=$.dL()
k=$.dJ()
$.dI()
j=$.dN()
i=$.dM()
h=q.B(t)
if(h!=null)return A.ae(a,A.cu(A.be(t),h))
else{h=p.B(t)
if(h!=null){h.method="call"
return A.ae(a,A.cu(A.be(t),h))}else if(o.B(t)!=null||n.B(t)!=null||m.B(t)!=null||l.B(t)!=null||k.B(t)!=null||n.B(t)!=null||j.B(t)!=null||i.B(t)!=null){A.be(t)
return A.ae(a,new A.aN())}}return A.ae(a,new A.bL(typeof t=="string"?t:""))}if(a instanceof RangeError){if(typeof t=="string"&&t.indexOf("call stack")!==-1)return new A.aV()
t=function(b){try{return String(b)}catch(g){}return null}(a)
return A.ae(a,new A.Q(!1,null,null,typeof t=="string"?t.replace(/^RangeError:\s*/,""):t))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof t=="string"&&t==="too much recursion")return new A.aV()
return a},
fd(a){var t
if(a==null)return new A.bO(a)
t=a.$cachedTrace
if(t!=null)return t
t=new A.bO(a)
if(typeof a==="object")a.$cachedTrace=t
return t},
dy(a){if(a==null)return J.J(a)
if(typeof a=="object")return A.bD(a)
return J.J(a)},
e0(a1){var t,s,r,q,p,o,n,m,l,k,j=a1.co,i=a1.iS,h=a1.iI,g=a1.nDA,f=a1.aI,e=a1.fs,d=a1.cs,c=e[0],b=d[0],a=j[c],a0=a1.fT
a0.toString
t=i?Object.create(new A.bH().constructor.prototype):Object.create(new A.ag(null,null).constructor.prototype)
t.$initialize=t.constructor
s=i?function static_tear_off(){this.$initialize()}:function tear_off(a2,a3){this.$initialize(a2,a3)}
t.constructor=s
s.prototype=t
t.$_name=c
t.$_target=a
r=!i
if(r)q=A.cQ(c,a,h,g)
else{t.$static_name=c
q=a}t.$S=A.dX(a0,i,h)
t[b]=q
for(p=q,o=1;o<e.length;++o){n=e[o]
if(typeof n=="string"){m=j[n]
l=n
n=m}else l=""
k=d[o]
if(k!=null){if(r)n=A.cQ(l,n,h,g)
t[k]=n}if(o===f)p=n}t.$C=p
t.$R=a1.rC
t.$D=a1.dV
return s},
dX(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.h("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.dU)}throw A.h("Error in functionType of tearoff")},
dY(a,b,c,d){var t=A.cP
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,t)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,t)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,t)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,t)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,t)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,t)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,t)}},
cQ(a,b,c,d){if(c)return A.e_(a,b,d)
return A.dY(b.length,d,a,b)},
dZ(a,b,c,d){var t=A.cP,s=A.dV
switch(b?-1:a){case 0:throw A.h(new A.bG("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,s,t)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,s,t)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,s,t)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,s,t)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,s,t)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,s,t)
default:return function(e,f,g){return function(){var r=[g(this)]
Array.prototype.push.apply(r,arguments)
return e.apply(f(this),r)}}(d,s,t)}},
e_(a,b,c){var t,s
if($.cN==null)$.cN=A.cM("interceptor")
if($.cO==null)$.cO=A.cM("receiver")
t=b.length
s=A.dZ(t,c,a,b)
return s},
cG(a){return A.e0(a)},
dU(a,b){return A.bc(v.typeUniverse,A.P(a.a),b)},
cP(a){return a.a},
dV(a){return a.b},
cM(a){var t,s,r,q=new A.ag("receiver","interceptor"),p=Object.getOwnPropertyNames(q)
p.$flags=1
t=p
for(p=t.length,s=0;s<p;++s){r=t[s]
if(q[r]===a)return r}throw A.h(A.cp("Field name "+a+" not found."))},
cg(a){return v.getIsolateTag(a)},
fL(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
fl(a){var t,s,r,q,p,o=A.be($.dx.$1(a)),n=$.ce[o]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.cl[o]
if(t!=null)return t
s=v.interceptorsByTag[o]
if(s==null){r=A.dl($.dv.$2(a,o))
if(r!=null){n=$.ce[r]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.cl[r]
if(t!=null)return t
s=v.interceptorsByTag[r]
o=r}}if(s==null)return null
t=s.prototype
q=o[0]
if(q==="!"){n=A.cm(t)
$.ce[o]=n
Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}if(q==="~"){$.cl[o]=t
return t}if(q==="-"){p=A.cm(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}if(q==="+")return A.dz(a,t)
if(q==="*")throw A.h(A.d3(o))
if(v.leafTags[o]===true){p=A.cm(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}else return A.dz(a,t)},
dz(a,b){var t=Object.getPrototypeOf(a)
Object.defineProperty(t,v.dispatchPropertyName,{value:J.cK(b,t,null,null),enumerable:false,writable:true,configurable:true})
return b},
cm(a){return J.cK(a,!1,null,!!a.$iz)},
fn(a,b,c){var t=b.prototype
if(v.leafTags[a]===true)return A.cm(t)
else return J.cK(t,c,null,null)},
fg(){if(!0===$.cI)return
$.cI=!0
A.fh()},
fh(){var t,s,r,q,p,o,n,m
$.ce=Object.create(null)
$.cl=Object.create(null)
A.ff()
t=v.interceptorsByTag
s=Object.getOwnPropertyNames(t)
if(typeof window!="undefined"){window
r=function(){}
for(q=0;q<s.length;++q){p=s[q]
o=$.dA.$1(p)
if(o!=null){n=A.fn(p,t[p],o)
if(n!=null){Object.defineProperty(o,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
r.prototype=o}}}}for(q=0;q<s.length;++q){p=s[q]
if(/^[A-Za-z_]/.test(p)){m=t[p]
t["!"+p]=m
t["~"+p]=m
t["-"+p]=m
t["+"+p]=m
t["*"+p]=m}}},
ff(){var t,s,r,q,p,o,n=B.j()
n=A.aq(B.k,A.aq(B.l,A.aq(B.h,A.aq(B.h,A.aq(B.m,A.aq(B.n,A.aq(B.o(B.f),n)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){t=dartNativeDispatchHooksTransformer
if(typeof t=="function")t=[t]
if(Array.isArray(t))for(s=0;s<t.length;++s){r=t[s]
if(typeof r=="function")n=r(n)||n}}q=n.getTag
p=n.getUnknownTag
o=n.prototypeForTag
$.dx=new A.ci(q)
$.dv=new A.cj(p)
$.dA=new A.ck(o)},
aq(a,b){return a(b)||b},
er(a,b){var t,s
for(t=0;t<a.length;++t){s=a[t]
if(!(t<b.length))return A.b(b,t)
if(!J.bR(s,b[t]))return!1}return!0},
f9(a,b){var t=b.length,s=v.rttc[""+t+";"+a]
if(s==null)return null
if(t===0)return s
if(t===s.length)return s.apply(null,b)
return s(b)},
fp(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
I:function I(a,b){this.a=a
this.b=b},
b5:function b5(a,b){this.a=a
this.b=b},
b6:function b6(a,b){this.a=a
this.b=b},
b7:function b7(a){this.a=a},
ay:function ay(){},
az:function az(a,b,c){this.a=a
this.b=b
this.$ti=c},
aP:function aP(){},
c4:function c4(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
aN:function aN(){},
bt:function bt(a,b,c){this.a=a
this.b=b
this.c=c},
bL:function bL(a){this.a=a},
bX:function bX(a){this.a=a},
bO:function bO(a){this.a=a
this.b=null},
R:function R(){},
bm:function bm(){},
bJ:function bJ(){},
bH:function bH(){},
ag:function ag(a,b){this.a=a
this.b=b},
bG:function bG(a){this.a=a},
aF:function aF(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
bV:function bV(a,b){this.a=a
this.b=b
this.c=null},
ci:function ci(a){this.a=a},
cj:function cj(a){this.a=a},
ck:function ck(a){this.a=a},
E:function E(){},
Y:function Y(){},
ao:function ao(){},
dm(a,b,c){},
eb(a,b,c){A.dm(a,b,c)
c=B.b.W(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
O(a,b,c){if(a>>>0!==a||a>=c)throw A.h(A.cd(b,a))},
T:function T(){},
am:function am(){},
aK:function aK(){},
ca:function ca(a){this.a=a},
bv:function bv(){},
r:function r(){},
V:function V(){},
aJ:function aJ(){},
U:function U(){},
bw:function bw(){},
bx:function bx(){},
by:function by(){},
bz:function bz(){},
bA:function bA(){},
aL:function aL(){},
aM:function aM(){},
bB:function bB(){},
b1:function b1(){},
b2:function b2(){},
b3:function b3(){},
b4:function b4(){},
cx(a,b){var t=b.c
return t==null?b.c=A.ba(a,"cR",[b.x]):t},
d0(a){var t=a.w
if(t===6||t===7)return A.d0(a.x)
return t===11||t===12},
ed(a){return a.as},
fo(a,b){var t,s=b.length
for(t=0;t<s;++t)if(!a[t].b(b[t]))return!1
return!0},
cf(a){return A.c9(v.typeUniverse,a,!1)},
a9(a0,a1,a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a1.w
switch(a){case 5:case 1:case 2:case 3:case 4:return a1
case 6:t=a1.x
s=A.a9(a0,t,a2,a3)
if(s===t)return a1
return A.db(a0,s,!0)
case 7:t=a1.x
s=A.a9(a0,t,a2,a3)
if(s===t)return a1
return A.da(a0,s,!0)
case 8:r=a1.y
q=A.ap(a0,r,a2,a3)
if(q===r)return a1
return A.ba(a0,a1.x,q)
case 9:p=a1.x
o=A.a9(a0,p,a2,a3)
n=a1.y
m=A.ap(a0,n,a2,a3)
if(o===p&&m===n)return a1
return A.cA(a0,o,m)
case 10:l=a1.x
k=a1.y
j=A.ap(a0,k,a2,a3)
if(j===k)return a1
return A.dc(a0,l,j)
case 11:i=a1.x
h=A.a9(a0,i,a2,a3)
g=a1.y
f=A.f3(a0,g,a2,a3)
if(h===i&&f===g)return a1
return A.d9(a0,h,f)
case 12:e=a1.y
a3+=e.length
d=A.ap(a0,e,a2,a3)
p=a1.x
o=A.a9(a0,p,a2,a3)
if(d===e&&o===p)return a1
return A.cB(a0,o,d,!0)
case 13:c=a1.x
if(c<a3)return a1
b=a2[c-a3]
if(b==null)return a1
return b
default:throw A.h(A.bl("Attempted to substitute unexpected RTI kind "+a))}},
ap(a,b,c,d){var t,s,r,q,p=b.length,o=A.cb(p)
for(t=!1,s=0;s<p;++s){r=b[s]
q=A.a9(a,r,c,d)
if(q!==r)t=!0
o[s]=q}return t?o:b},
f4(a,b,c,d){var t,s,r,q,p,o,n=b.length,m=A.cb(n)
for(t=!1,s=0;s<n;s+=3){r=b[s]
q=b[s+1]
p=b[s+2]
o=A.a9(a,p,c,d)
if(o!==p)t=!0
m.splice(s,3,r,q,o)}return t?m:b},
f3(a,b,c,d){var t,s=b.a,r=A.ap(a,s,c,d),q=b.b,p=A.ap(a,q,c,d),o=b.c,n=A.f4(a,o,c,d)
if(r===s&&p===q&&n===o)return b
t=new A.bN()
t.a=r
t.b=p
t.c=n
return t},
u(a,b){a[v.arrayRti]=b
return a},
dw(a){var t=a.$S
if(t!=null){if(typeof t=="number")return A.fe(t)
return a.$S()}return null},
fi(a,b){var t
if(A.d0(b))if(a instanceof A.R){t=A.dw(a)
if(t!=null)return t}return A.P(a)},
P(a){if(a instanceof A.l)return A.t(a)
if(Array.isArray(a))return A.a8(a)
return A.cD(J.ab(a))},
a8(a){var t=a[v.arrayRti],s=u.b
if(t==null)return s
if(t.constructor!==s.constructor)return s
return t},
t(a){var t=a.$ti
return t!=null?t:A.cD(a)},
cD(a){var t=a.constructor,s=t.$ccache
if(s!=null)return s
return A.eO(a,t)},
eO(a,b){var t=a instanceof A.R?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,s=A.ez(v.typeUniverse,t.name)
b.$ccache=s
return s},
fe(a){var t,s=v.types,r=s[a]
if(typeof r=="string"){t=A.c9(v.typeUniverse,r,!1)
s[a]=t
return t}return r},
fc(a){return A.aa(A.t(a))},
cF(a){var t
if(a instanceof A.E)return A.fa(a.$r,a.J())
t=a instanceof A.R?A.dw(a):null
if(t!=null)return t
if(u.t.b(a))return J.dS(a).a
if(Array.isArray(a))return A.a8(a)
return A.P(a)},
aa(a){var t=a.r
return t==null?a.r=new A.c8(a):t},
fa(a,b){var t,s,r=b,q=r.length
if(q===0)return u.F
if(0>=q)return A.b(r,0)
t=A.bc(v.typeUniverse,A.cF(r[0]),"@<0>")
for(s=1;s<q;++s){if(!(s<r.length))return A.b(r,s)
t=A.de(v.typeUniverse,t,A.cF(r[s]))}return A.bc(v.typeUniverse,t,a)},
F(a){return A.aa(A.c9(v.typeUniverse,a,!1))},
eN(a){var t=this
t.b=A.f2(t)
return t.b(a)},
f2(a){var t,s,r,q,p
if(a===u.K)return A.eU
if(A.ac(a))return A.eY
t=a.w
if(t===6)return A.eL
if(t===1)return A.dt
if(t===7)return A.eP
s=A.f1(a)
if(s!=null)return s
if(t===8){r=a.x
if(a.y.every(A.ac)){a.f="$i"+r
if(r==="i")return A.eS
if(a===u.m)return A.eR
return A.eX}}else if(t===10){q=A.f9(a.x,a.y)
p=q==null?A.dt:q
return p==null?A.dk(p):p}return A.eJ},
f1(a){if(a.w===8){if(a===u.S)return A.dr
if(a===u.i||a===u.H)return A.eT
if(a===u.N)return A.eW
if(a===u.y)return A.cE}return null},
eM(a){var t=this,s=A.eI
if(A.ac(t))s=A.eF
else if(t===u.K)s=A.dk
else if(A.ar(t)){s=A.eK
if(t===u.w)s=A.eD
else if(t===u.v)s=A.dl
else if(t===u.u)s=A.eB
else if(t===u.x)s=A.dj
else if(t===u.I)s=A.eC
else if(t===u.A)s=A.di}else if(t===u.S)s=A.a_
else if(t===u.N)s=A.be
else if(t===u.y)s=A.dh
else if(t===u.H)s=A.eE
else if(t===u.i)s=A.bP
else if(t===u.m)s=A.cC
t.a=s
return t.a(a)},
eJ(a){var t=this
if(a==null)return A.ar(t)
return A.fk(v.typeUniverse,A.fi(a,t),t)},
eL(a){if(a==null)return!0
return this.x.b(a)},
eX(a){var t,s=this
if(a==null)return A.ar(s)
t=s.f
if(a instanceof A.l)return!!a[t]
return!!J.ab(a)[t]},
eS(a){var t,s=this
if(a==null)return A.ar(s)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
t=s.f
if(a instanceof A.l)return!!a[t]
return!!J.ab(a)[t]},
eR(a){var t=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.l)return!!a[t.f]
return!0}if(typeof a=="function")return!0
return!1},
ds(a){if(typeof a=="object"){if(a instanceof A.l)return u.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
eI(a){var t=this
if(a==null){if(A.ar(t))return a}else if(t.b(a))return a
throw A.v(A.dn(a,t),new Error())},
eK(a){var t=this
if(a==null||t.b(a))return a
throw A.v(A.dn(a,t),new Error())},
dn(a,b){return new A.b8("TypeError: "+A.d4(a,A.A(b,null)))},
d4(a,b){return A.bT(a)+": type '"+A.A(A.cF(a),null)+"' is not a subtype of type '"+b+"'"},
C(a,b){return new A.b8("TypeError: "+A.d4(a,b))},
eP(a){var t=this
return t.x.b(a)||A.cx(v.typeUniverse,t).b(a)},
eU(a){return a!=null},
dk(a){if(a!=null)return a
throw A.v(A.C(a,"Object"),new Error())},
eY(a){return!0},
eF(a){return a},
dt(a){return!1},
cE(a){return!0===a||!1===a},
dh(a){if(!0===a)return!0
if(!1===a)return!1
throw A.v(A.C(a,"bool"),new Error())},
eB(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.v(A.C(a,"bool?"),new Error())},
bP(a){if(typeof a=="number")return a
throw A.v(A.C(a,"double"),new Error())},
eC(a){if(typeof a=="number")return a
if(a==null)return a
throw A.v(A.C(a,"double?"),new Error())},
dr(a){return typeof a=="number"&&Math.floor(a)===a},
a_(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.v(A.C(a,"int"),new Error())},
eD(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.v(A.C(a,"int?"),new Error())},
eT(a){return typeof a=="number"},
eE(a){if(typeof a=="number")return a
throw A.v(A.C(a,"num"),new Error())},
dj(a){if(typeof a=="number")return a
if(a==null)return a
throw A.v(A.C(a,"num?"),new Error())},
eW(a){return typeof a=="string"},
be(a){if(typeof a=="string")return a
throw A.v(A.C(a,"String"),new Error())},
dl(a){if(typeof a=="string")return a
if(a==null)return a
throw A.v(A.C(a,"String?"),new Error())},
cC(a){if(A.ds(a))return a
throw A.v(A.C(a,"JSObject"),new Error())},
di(a){if(a==null)return a
if(A.ds(a))return a
throw A.v(A.C(a,"JSObject?"),new Error())},
du(a,b){var t,s,r
for(t="",s="",r=0;r<a.length;++r,s=", ")t+=s+A.A(a[r],b)
return t},
f_(a,b){var t,s,r,q,p,o,n=a.x,m=a.y
if(""===n)return"("+A.du(m,b)+")"
t=m.length
s=n.split(",")
r=s.length-t
for(q="(",p="",o=0;o<t;++o,p=", "){q+=p
if(r===0)q+="{"
q+=A.A(m[o],b)
if(r>=0)q+=" "+s[r];++r}return q+"})"},
dp(a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=", ",a1=null
if(a4!=null){t=a4.length
if(a3==null)a3=A.u([],u.s)
else a1=a3.length
s=a3.length
for(r=t;r>0;--r)B.a.t(a3,"T"+(s+r))
for(q=u.Q,p="<",o="",r=0;r<t;++r,o=a0){n=a3.length
m=n-1-r
if(!(m>=0))return A.b(a3,m)
p=p+o+a3[m]
l=a4[r]
k=l.w
if(!(k===2||k===3||k===4||k===5||l===q))p+=" extends "+A.A(l,a3)}p+=">"}else p=""
q=a2.x
j=a2.y
i=j.a
h=i.length
g=j.b
f=g.length
e=j.c
d=e.length
c=A.A(q,a3)
for(b="",a="",r=0;r<h;++r,a=a0)b+=a+A.A(i[r],a3)
if(f>0){b+=a+"["
for(a="",r=0;r<f;++r,a=a0)b+=a+A.A(g[r],a3)
b+="]"}if(d>0){b+=a+"{"
for(a="",r=0;r<d;r+=3,a=a0){b+=a
if(e[r+1])b+="required "
b+=A.A(e[r+2],a3)+" "+e[r]}b+="}"}if(a1!=null){a3.toString
a3.length=a1}return p+"("+b+") => "+c},
A(a,b){var t,s,r,q,p,o,n,m=a.w
if(m===5)return"erased"
if(m===2)return"dynamic"
if(m===3)return"void"
if(m===1)return"Never"
if(m===4)return"any"
if(m===6){t=a.x
s=A.A(t,b)
r=t.w
return(r===11||r===12?"("+s+")":s)+"?"}if(m===7)return"FutureOr<"+A.A(a.x,b)+">"
if(m===8){q=A.f5(a.x)
p=a.y
return p.length>0?q+("<"+A.du(p,b)+">"):q}if(m===10)return A.f_(a,b)
if(m===11)return A.dp(a,b,null)
if(m===12)return A.dp(a.x,b,a.y)
if(m===13){o=a.x
n=b.length
o=n-1-o
if(!(o>=0&&o<n))return A.b(b,o)
return b[o]}return"?"},
f5(a){var t=A.dB(a)
if(t!=null)return t
return"minified:"+a},
eA(a,b){var t=a.tR[b]
while(typeof t=="string")t=a.tR[t]
return t},
ez(a,b){var t,s,r,q,p,o=a.eT,n=o[b]
if(n==null)return A.c9(a,b,!1)
else if(typeof n=="number"){t=n
s=A.bb(a,5,"#")
r=A.cb(t)
for(q=0;q<t;++q)r[q]=s
p=A.ba(a,b,r)
o[b]=p
return p}else return n},
ey(a,b){return A.df(a.tR,b)},
ex(a,b){return A.df(a.eT,b)},
c9(a,b,c){var t,s=a.eC,r=s.get(b)
if(r!=null)return r
t=A.dd(a,null,b,!1)
s.set(b,t)
return t},
bc(a,b,c){var t,s,r=b.z
if(r==null)r=b.z=new Map()
t=r.get(c)
if(t!=null)return t
s=A.dd(a,b,c,!0)
r.set(c,s)
return s},
de(a,b,c){var t,s,r,q=b.Q
if(q==null)q=b.Q=new Map()
t=c.as
s=q.get(t)
if(s!=null)return s
r=A.cA(a,b,c.w===9?c.y:[c])
q.set(t,r)
return r},
dd(a,b,c,d){return A.ep(A.ej(a,b,c,d))},
Z(a,b){b.a=A.eM
b.b=A.eN
return b},
bb(a,b,c){var t,s,r=a.eC.get(c)
if(r!=null)return r
t=new A.D(null,null)
t.w=b
t.as=c
s=A.Z(a,t)
a.eC.set(c,s)
return s},
db(a,b,c){var t,s=b.as+"?",r=a.eC.get(s)
if(r!=null)return r
t=A.ev(a,b,s,c)
a.eC.set(s,t)
return t},
ev(a,b,c,d){var t,s,r
if(d){t=b.w
s=!0
if(!A.ac(b))if(!(b===u.P||b===u.T))if(t!==6)s=t===7&&A.ar(b.x)
if(s)return b
else if(t===1)return u.P}r=new A.D(null,null)
r.w=6
r.x=b
r.as=c
return A.Z(a,r)},
da(a,b,c){var t,s=b.as+"/",r=a.eC.get(s)
if(r!=null)return r
t=A.et(a,b,s,c)
a.eC.set(s,t)
return t},
et(a,b,c,d){var t,s
if(d){t=b.w
if(A.ac(b)||b===u.K)return b
else if(t===1)return A.ba(a,"cR",[b])
else if(b===u.P||b===u.T)return u.V}s=new A.D(null,null)
s.w=7
s.x=b
s.as=c
return A.Z(a,s)},
ew(a,b){var t,s,r=""+b+"^",q=a.eC.get(r)
if(q!=null)return q
t=new A.D(null,null)
t.w=13
t.x=b
t.as=r
s=A.Z(a,t)
a.eC.set(r,s)
return s},
b9(a){var t,s,r,q=a.length
for(t="",s="",r=0;r<q;++r,s=",")t+=s+a[r].as
return t},
es(a){var t,s,r,q,p,o=a.length
for(t="",s="",r=0;r<o;r+=3,s=","){q=a[r]
p=a[r+1]?"!":":"
t+=s+q+p+a[r+2].as}return t},
ba(a,b,c){var t,s,r,q=b
if(c.length>0)q+="<"+A.b9(c)+">"
t=a.eC.get(q)
if(t!=null)return t
s=new A.D(null,null)
s.w=8
s.x=b
s.y=c
if(c.length>0)s.c=c[0]
s.as=q
r=A.Z(a,s)
a.eC.set(q,r)
return r},
cA(a,b,c){var t,s,r,q,p,o
if(b.w===9){t=b.x
s=b.y.concat(c)}else{s=c
t=b}r=t.as+(";<"+A.b9(s)+">")
q=a.eC.get(r)
if(q!=null)return q
p=new A.D(null,null)
p.w=9
p.x=t
p.y=s
p.as=r
o=A.Z(a,p)
a.eC.set(r,o)
return o},
dc(a,b,c){var t,s,r="+"+(b+"("+A.b9(c)+")"),q=a.eC.get(r)
if(q!=null)return q
t=new A.D(null,null)
t.w=10
t.x=b
t.y=c
t.as=r
s=A.Z(a,t)
a.eC.set(r,s)
return s},
d9(a,b,c){var t,s,r,q,p,o=b.as,n=c.a,m=n.length,l=c.b,k=l.length,j=c.c,i=j.length,h="("+A.b9(n)
if(k>0){t=m>0?",":""
h+=t+"["+A.b9(l)+"]"}if(i>0){t=m>0?",":""
h+=t+"{"+A.es(j)+"}"}s=o+(h+")")
r=a.eC.get(s)
if(r!=null)return r
q=new A.D(null,null)
q.w=11
q.x=b
q.y=c
q.as=s
p=A.Z(a,q)
a.eC.set(s,p)
return p},
cB(a,b,c,d){var t,s=b.as+("<"+A.b9(c)+">"),r=a.eC.get(s)
if(r!=null)return r
t=A.eu(a,b,c,s,d)
a.eC.set(s,t)
return t},
eu(a,b,c,d,e){var t,s,r,q,p,o,n,m
if(e){t=c.length
s=A.cb(t)
for(r=0,q=0;q<t;++q){p=c[q]
if(p.w===1){s[q]=p;++r}}if(r>0){o=A.a9(a,b,s,0)
n=A.ap(a,c,s,0)
return A.cB(a,o,n,c!==n)}}m=new A.D(null,null)
m.w=12
m.x=b
m.y=c
m.as=d
return A.Z(a,m)},
ej(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
ep(a){var t,s,r,q,p,o,n,m=a.r,l=a.s
for(t=m.length,s=0;s<t;){r=m.charCodeAt(s)
if(r>=48&&r<=57)s=A.el(s+1,r,m,l)
else if((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124)s=A.d6(a,s,m,l,!1)
else if(r===46)s=A.d6(a,s,m,l,!0)
else{++s
switch(r){case 44:break
case 58:l.push(!1)
break
case 33:l.push(!0)
break
case 59:l.push(A.a5(a.u,a.e,l.pop()))
break
case 94:l.push(A.ew(a.u,l.pop()))
break
case 35:l.push(A.bb(a.u,5,"#"))
break
case 64:l.push(A.bb(a.u,2,"@"))
break
case 126:l.push(A.bb(a.u,3,"~"))
break
case 60:l.push(a.p)
a.p=l.length
break
case 62:A.en(a,l)
break
case 38:A.em(a,l)
break
case 63:q=a.u
l.push(A.db(q,A.a5(q,a.e,l.pop()),a.n))
break
case 47:q=a.u
l.push(A.da(q,A.a5(q,a.e,l.pop()),a.n))
break
case 40:l.push(-3)
l.push(a.p)
a.p=l.length
break
case 41:A.ek(a,l)
break
case 91:l.push(a.p)
a.p=l.length
break
case 93:p=l.splice(a.p)
A.d7(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-1)
break
case 123:l.push(a.p)
a.p=l.length
break
case 125:p=l.splice(a.p)
A.eq(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-2)
break
case 43:o=m.indexOf("(",s)
l.push(m.substring(s,o))
l.push(-4)
l.push(a.p)
a.p=l.length
s=o+1
break
default:throw"Bad character "+r}}}n=l.pop()
return A.a5(a.u,a.e,n)},
el(a,b,c,d){var t,s,r=b-48
for(t=c.length;a<t;++a){s=c.charCodeAt(a)
if(!(s>=48&&s<=57))break
r=r*10+(s-48)}d.push(r)
return a},
d6(a,b,c,d,e){var t,s,r,q,p,o,n=b+1
for(t=c.length;n<t;++n){s=c.charCodeAt(n)
if(s===46){if(e)break
e=!0}else{if(!((((s|32)>>>0)-97&65535)<26||s===95||s===36||s===124))r=s>=48&&s<=57
else r=!0
if(!r)break}}q=c.substring(b,n)
if(e){t=a.u
p=a.e
if(p.w===9)p=p.x
o=A.eA(t,p.x)[q]
if(o==null)A.bi('No "'+q+'" in "'+A.ed(p)+'"')
d.push(A.bc(t,p,o))}else d.push(q)
return n},
en(a,b){var t,s=a.u,r=A.d5(a,b),q=b.pop()
if(typeof q=="string")b.push(A.ba(s,q,r))
else{t=A.a5(s,a.e,q)
switch(t.w){case 11:b.push(A.cB(s,t,r,a.n))
break
default:b.push(A.cA(s,t,r))
break}}},
ek(a,b){var t,s,r,q=a.u,p=b.pop(),o=null,n=null
if(typeof p=="number")switch(p){case-1:o=b.pop()
break
case-2:n=b.pop()
break
default:b.push(p)
break}else b.push(p)
t=A.d5(a,b)
p=b.pop()
switch(p){case-3:p=b.pop()
if(o==null)o=q.sEA
if(n==null)n=q.sEA
s=A.a5(q,a.e,p)
r=new A.bN()
r.a=t
r.b=o
r.c=n
b.push(A.d9(q,s,r))
return
case-4:b.push(A.dc(q,b.pop(),t))
return
default:throw A.h(A.bl("Unexpected state under `()`: "+A.m(p)))}},
em(a,b){var t=b.pop()
if(0===t){b.push(A.bb(a.u,1,"0&"))
return}if(1===t){b.push(A.bb(a.u,4,"1&"))
return}throw A.h(A.bl("Unexpected extended operation "+A.m(t)))},
d5(a,b){var t=b.splice(a.p)
A.d7(a.u,a.e,t)
a.p=b.pop()
return t},
a5(a,b,c){if(typeof c=="string")return A.ba(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.eo(a,b,c)}else return c},
d7(a,b,c){var t,s=c.length
for(t=0;t<s;++t)c[t]=A.a5(a,b,c[t])},
eq(a,b,c){var t,s=c.length
for(t=2;t<s;t+=3)c[t]=A.a5(a,b,c[t])},
eo(a,b,c){var t,s,r=b.w
if(r===9){if(c===0)return b.x
t=b.y
s=t.length
if(c<=s)return t[c-1]
c-=s
b=b.x
r=b.w}else if(c===0)return b
if(r!==8)throw A.h(A.bl("Indexed base must be an interface type"))
t=b.y
if(c<=t.length)return t[c-1]
throw A.h(A.bl("Bad index "+c+" for "+b.h(0)))},
fk(a,b,c){var t,s=b.d
if(s==null)s=b.d=new Map()
t=s.get(c)
if(t==null){t=A.q(a,b,null,c,null)
s.set(c,t)}return t},
q(a,b,c,d,e){var t,s,r,q,p,o,n,m,l,k,j
if(b===d)return!0
if(A.ac(d))return!0
t=b.w
if(t===4)return!0
if(A.ac(b))return!1
if(b.w===1)return!0
s=t===13
if(s)if(A.q(a,c[b.x],c,d,e))return!0
r=d.w
q=u.P
if(b===q||b===u.T){if(r===7)return A.q(a,b,c,d.x,e)
return d===q||d===u.T||r===6}if(d===u.K){if(t===7)return A.q(a,b.x,c,d,e)
return t!==6}if(t===7){if(!A.q(a,b.x,c,d,e))return!1
return A.q(a,A.cx(a,b),c,d,e)}if(t===6)return A.q(a,q,c,d,e)&&A.q(a,b.x,c,d,e)
if(r===7){if(A.q(a,b,c,d.x,e))return!0
return A.q(a,b,c,A.cx(a,d),e)}if(r===6)return A.q(a,b,c,q,e)||A.q(a,b,c,d.x,e)
if(s)return!1
q=t!==11
if((!q||t===12)&&d===u.Z)return!0
p=t===10
if(p&&d===u.L)return!0
if(r===12){if(b===u.g)return!0
if(t!==12)return!1
o=b.y
n=d.y
m=o.length
if(m!==n.length)return!1
c=c==null?o:o.concat(c)
e=e==null?n:n.concat(e)
for(l=0;l<m;++l){k=o[l]
j=n[l]
if(!A.q(a,k,c,j,e)||!A.q(a,j,e,k,c))return!1}return A.dq(a,b.x,c,d.x,e)}if(r===11){if(b===u.g)return!0
if(q)return!1
return A.dq(a,b,c,d,e)}if(t===8){if(r!==8)return!1
return A.eQ(a,b,c,d,e)}if(p&&r===10)return A.eV(a,b,c,d,e)
return!1},
dq(a2,a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
if(!A.q(a2,a3.x,a4,a5.x,a6))return!1
t=a3.y
s=a5.y
r=t.a
q=s.a
p=r.length
o=q.length
if(p>o)return!1
n=o-p
m=t.b
l=s.b
k=m.length
j=l.length
if(p+k<o+j)return!1
for(i=0;i<p;++i){h=r[i]
if(!A.q(a2,q[i],a6,h,a4))return!1}for(i=0;i<n;++i){h=m[i]
if(!A.q(a2,q[p+i],a6,h,a4))return!1}for(i=0;i<j;++i){h=m[n+i]
if(!A.q(a2,l[i],a6,h,a4))return!1}g=t.c
f=s.c
e=g.length
d=f.length
for(c=0,b=0;b<d;b+=3){a=f[b]
for(;;){if(c>=e)return!1
a0=g[c]
c+=3
if(a<a0)return!1
a1=g[c-2]
if(a0<a){if(a1)return!1
continue}h=f[b+1]
if(a1&&!h)return!1
h=g[c-1]
if(!A.q(a2,f[b+2],a6,h,a4))return!1
break}}while(c<e){if(g[c+1])return!1
c+=3}return!0},
eQ(a,b,c,d,e){var t,s,r,q,p,o=b.x,n=d.x
while(o!==n){t=a.tR[o]
if(t==null)return!1
if(typeof t=="string"){o=t
continue}s=t[n]
if(s==null)return!1
r=s.length
q=r>0?new Array(r):v.typeUniverse.sEA
for(p=0;p<r;++p)q[p]=A.bc(a,b,s[p])
return A.dg(a,q,null,c,d.y,e)}return A.dg(a,b.y,null,c,d.y,e)},
dg(a,b,c,d,e,f){var t,s=b.length
for(t=0;t<s;++t)if(!A.q(a,b[t],d,e[t],f))return!1
return!0},
eV(a,b,c,d,e){var t,s=b.y,r=d.y,q=s.length
if(q!==r.length)return!1
if(b.x!==d.x)return!1
for(t=0;t<q;++t)if(!A.q(a,s[t],c,r[t],e))return!1
return!0},
ar(a){var t=a.w,s=!0
if(!(a===u.P||a===u.T))if(!A.ac(a))if(t!==6)s=t===7&&A.ar(a.x)
return s},
ac(a){var t=a.w
return t===2||t===3||t===4||t===5||a===u.Q},
df(a,b){var t,s,r=Object.keys(b),q=r.length
for(t=0;t<q;++t){s=r[t]
a[s]=b[s]}},
cb(a){return a>0?new Array(a):v.typeUniverse.sEA},
D:function D(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
bN:function bN(){this.c=this.b=this.a=null},
c8:function c8(a){this.a=a},
bM:function bM(){},
b8:function b8(a){this.a=a},
d8(a,b,c){return 0},
a7:function a7(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
a6:function a6(a,b){this.a=a
this.$ti=b},
e8(a,b){return new A.aF(a.i("@<0>").G(b).i("aF<1,2>"))},
cv(a){var t,s
if(A.cJ(a))return"{...}"
t=new A.bI("")
try{s={}
B.a.t($.B,a)
t.a+="{"
s.a=!0
a.a0(0,new A.bW(s,t))
t.a+="}"}finally{if(0>=$.B.length)return A.b($.B,-1)
$.B.pop()}s=t.a
return s.charCodeAt(0)==0?s:s},
f:function f(){},
aI:function aI(){},
bW:function bW(a,b){this.a=a
this.b=b},
e9(a,b,c,d){var t,s=c?J.cW(a,d):J.cV(a,d)
if(a!==0&&b!=null)for(t=0;t<s.length;++t)s[t]=b
return s},
ea(a,b,c){var t,s,r=A.u([],c.i("n<0>"))
for(t=a.length,s=0;s<a.length;a.length===t||(0,A.bh)(a),++s)B.a.t(r,c.a(a[s]))
r.$flags=1
return r},
cX(a,b){var t,s=A.u([],b.i("n<0>"))
for(t=a.gu(a);t.k();)B.a.t(s,t.gl())
return s},
d1(a,b,c){var t=J.as(b)
if(!t.k())return a
if(c.length===0){do a+=A.m(t.gl())
while(t.k())}else{a+=A.m(t.gl())
while(t.k())a=a+c+A.m(t.gl())}return a},
bT(a){if(typeof a=="number"||A.cE(a)||a==null)return J.at(a)
if(typeof a=="string")return JSON.stringify(a)
return A.d_(a)},
bl(a){return new A.bk(a)},
cp(a){return new A.Q(!1,null,null,a)},
au(a,b,c){return a},
bF(a,b,c,d,e){return new A.aO(b,c,!0,a,d,"Invalid value")},
cw(a,b,c){if(0>a||a>c)throw A.h(A.bF(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.h(A.bF(b,a,c,"end",null))
return b}return c},
H(a,b){return a},
cs(a,b,c,d){return new A.bo(b,!0,a,d,"Index out of range")},
ei(a){return new A.aZ(a)},
d3(a){return new A.bK(a)},
c1(a){return new A.an(a)},
bS(a){return new A.bn(a)},
e5(a,b,c){var t,s
if(A.cJ(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}t=A.u([],u.s)
B.a.t($.B,a)
try{A.eZ(a,t)}finally{if(0>=$.B.length)return A.b($.B,-1)
$.B.pop()}s=A.d1(b,u.U.a(t),", ")+c
return s.charCodeAt(0)==0?s:s},
cU(a,b,c){var t,s
if(A.cJ(a))return b+"..."+c
t=new A.bI(b)
B.a.t($.B,a)
try{s=t
s.a=A.d1(s.a,a,", ")}finally{if(0>=$.B.length)return A.b($.B,-1)
$.B.pop()}t.a+=c
s=t.a
return s.charCodeAt(0)==0?s:s},
eZ(a,b){var t,s,r,q,p,o,n,m=a.gu(a),l=0,k=0
for(;;){if(!(l<80||k<3))break
if(!m.k())return
t=A.m(m.gl())
B.a.t(b,t)
l+=t.length+2;++k}if(!m.k()){if(k<=5)return
if(0>=b.length)return A.b(b,-1)
s=b.pop()
if(0>=b.length)return A.b(b,-1)
r=b.pop()}else{q=m.gl();++k
if(!m.k()){if(k<=4){B.a.t(b,A.m(q))
return}s=A.m(q)
if(0>=b.length)return A.b(b,-1)
r=b.pop()
l+=s.length+2}else{p=m.gl();++k
for(;m.k();q=p,p=o){o=m.gl();++k
if(k>100){for(;;){if(!(l>75&&k>3))break
if(0>=b.length)return A.b(b,-1)
l-=b.pop().length+2;--k}B.a.t(b,"...")
return}}r=A.m(q)
s=A.m(p)
l+=s.length+r.length+4}}if(k>b.length+2){l+=5
n="..."}else n=null
for(;;){if(!(l>80&&b.length>3))break
if(0>=b.length)return A.b(b,-1)
l-=b.pop().length+2
if(n==null){l+=5
n="..."}}if(n!=null)B.a.t(b,n)
B.a.t(b,r)
B.a.t(b,s)},
cY(a,b,c,d){var t
if(B.d===c){t=B.b.gn(a)
b=J.J(b)
return A.c3(A.M(A.M($.bQ(),t),b))}if(B.d===d){t=B.b.gn(a)
b=J.J(b)
c=J.J(c)
return A.c3(A.M(A.M(A.M($.bQ(),t),b),c))}t=B.b.gn(a)
b=J.J(b)
c=J.J(c)
d=J.J(d)
d=A.c3(A.M(A.M(A.M(A.M($.bQ(),t),b),c),d))
return d},
ec(a){var t,s,r=$.bQ()
for(t=a.length,s=0;s<a.length;a.length===t||(0,A.bh)(a),++s)r=A.M(r,J.J(a[s]))
return A.c3(r)},
p:function p(){},
bk:function bk(a){this.a=a},
aX:function aX(){},
Q:function Q(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
aO:function aO(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
bo:function bo(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
aZ:function aZ(a){this.a=a},
bK:function bK(a){this.a=a},
an:function an(a){this.a=a},
bn:function bn(a){this.a=a},
aV:function aV(){},
c:function c(){},
a4:function a4(){},
l:function l(){},
bI:function bI(a){this.a=a},
cy(a){var t=B.q.ak(a,0,1)
return t<=0.04045?t/12.92:Math.pow((t+0.055)/1.055,2.4)},
aR:function aR(){},
aQ:function aQ(a,b){this.a=a
this.b=b},
aT:function aT(a,b,c){this.a=a
this.b=b
this.c=c},
aS:function aS(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
bY:function bY(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=0
_.c=b
_.d=c
_.e=d
_.f=e
_.r=f
_.w=g
_.x=h},
bZ:function bZ(a,b){this.a=a
this.b=b},
fq(){var t,s,r,q,p=v.G,o=A.e6(p,"DedicatedWorkerGlobalScope")
if(!o)throw A.h(A.c1("The splat sort worker runs in a dedicated worker."))
o=new Float32Array(0)
t=new Float32Array(0)
s=new Uint32Array(0)
r=new Uint32Array(0)
o=new A.cn(new A.c_(new A.bY(!1,B.v,o,t,s,r,B.u,new Float64Array(3))),p)
if(typeof o=="function")A.bi(A.cp("Attempting to rewrap a JS function."))
q=function(a,b){return function(c){return a(b,c,arguments.length)}}(A.eG,o)
q[$.cL()]=o
p.onmessage=q},
f0(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=u.r.a(b.tiles)
A:{if(e!=null){t=A.a_(b.generation)
s=A.u([],u.e)
r=J.as(u.k.b(e)?e:new A.ax(e,A.a8(e).i("ax<1,k>")))
q=u.E
p=u.J
while(r.k()){o=r.gl()
n=A.a_(o.id)
m=p.a(o.floats)
if(m==null)m=f
l=p.a(o.harmonics)
if(l==null)l=f
k=q.a(o.toLayer)
j=q.a(o.frame)
i=A.a_(o.degree)
s.push(new A.b7([A.dh(o.antialiased),i,m,j,l,n,k]))}t=new A.aQ(t,s)
break A}t=new A.aT(A.bP(b.x),A.bP(b.y),A.bP(b.z))
break A}for(t=a.a5(t),s=t.$ti,t=new A.a7(t.a(),s.i("a7<1>")),s=s.c,h=f;t.k();){r=t.b
g=r==null?s.a(r):r
if(g!=null)h=g}return h},
cn:function cn(a,b){this.a=a
this.b=b},
c_:function c_(a){this.a=a},
f7(a,b,c,d,e,f,g){var t,s,r,q,p,o,n,m,l=new A.cc(b,g,a)
l.$2(0,-0.4886025119029199*e)
l.$2(1,0.4886025119029199*f)
l.$2(2,-0.4886025119029199*d)
if(c<2)return
t=d*d
s=e*e
r=f*f
l.$2(3,1.0925484305920792*d*e)
l.$2(4,-1.0925484305920792*e*f)
q=2*r
l.$2(5,0.31539156525252005*(q-t-s))
l.$2(6,-1.0925484305920792*d*f)
p=t-s
l.$2(7,0.5462742152960396*p)
if(c<3)return
o=3*t
l.$2(8,-0.5900435899266435*e*(o-s))
l.$2(9,2.890611442640554*d*e*f)
n=4*r-t-s
l.$2(10,-0.4570457994644658*e*n)
m=3*s
l.$2(11,0.3731763325901154*f*(q-o-m))
l.$2(12,-0.4570457994644658*d*n)
l.$2(13,1.445305721320277*f*p)
l.$2(14,-0.5900435899266435*d*(t-m))},
cc:function cc(a,b,c){this.a=a
this.b=b
this.c=c},
dB(a){return v.mangledGlobalNames[a]},
fr(a){throw A.v(new A.bu("Field '"+a+"' has been assigned during initialization."),new Error())},
e6(a,b){var t,s,r,q,p
if(b.length===0)return!1
t=b.split(".")
s=v.G
for(r=t.length,q=0;q<r;++q,s=p){p=s[t[q]]
A.di(p)
if(p==null)return!1}return a instanceof u.g.a(s)},
eG(a,b,c){u.Z.a(a)
if(A.a_(c)>=1)return a.$1(b)
return a.$0()},
fm(){return A.fq()}},B={}
var w=[A,J,B]
var $={}
A.ct.prototype={}
J.bp.prototype={
D(a,b){return a===b},
gn(a){return A.bD(a)},
h(a){return"Instance of '"+A.bE(a)+"'"},
gp(a){return A.aa(A.cD(this))}}
J.br.prototype={
h(a){return String(a)},
gn(a){return a?519018:218159},
gp(a){return A.aa(u.y)},
$ij:1,
$ibf:1}
J.aB.prototype={
D(a,b){return null==b},
h(a){return"null"},
gn(a){return 0},
$ij:1}
J.aE.prototype={$ik:1}
J.S.prototype={
gn(a){return 0},
h(a){return String(a)}}
J.bC.prototype={}
J.aY.prototype={}
J.K.prototype={
h(a){var t=a[$.dD()]
if(t==null)t=a[$.cL()]
if(t==null)return this.a7(a)
return"JavaScript function for "+J.at(t)},
$iaj:1}
J.ak.prototype={
gn(a){return 0},
h(a){return String(a)}}
J.al.prototype={
gn(a){return 0},
h(a){return String(a)}}
J.n.prototype={
t(a,b){A.a8(a).c.a(b)
a.$flags&1&&A.y(a,29)
a.push(b)},
A(a,b){return A.c2(a,b,null,A.a8(a).c)},
C(a,b){if(!(b>=0&&b<a.length))return A.b(a,b)
return a[b]},
v(a,b,c,d,e){var t,s,r,q
A.a8(a).i("c<1>").a(d)
a.$flags&2&&A.y(a,5)
A.cw(b,c,a.length)
t=c-b
if(t===0)return
A.H(e,"skipCount")
s=A.t(d)
s=A.cq(J.bj(d.a,e),s.c,s.y[1])
s=A.cX(s,A.t(s).i("c.E"))
s.$flags=1
r=s
if(t>r.length)throw A.h(A.cT())
if(0<b)for(q=t-1;q>=0;--q){if(!(q>=0&&q<r.length))return A.b(r,q)
a[b+q]=r[q]}else for(q=0;q<t;++q){if(!(q>=0&&q<r.length))return A.b(r,q)
a[b+q]=r[q]}},
h(a){return A.cU(a,"[","]")},
gu(a){return new J.av(a,a.length,A.a8(a).i("av<1>"))},
gn(a){return A.bD(a)},
gj(a){return a.length},
q(a,b){if(!(b>=0&&b<a.length))throw A.h(A.cd(a,b))
return a[b]},
m(a,b,c){A.a8(a).c.a(c)
a.$flags&2&&A.y(a)
if(!(b>=0&&b<a.length))throw A.h(A.cd(a,b))
a[b]=c},
$id:1,
$ic:1,
$ii:1}
J.bq.prototype={
ao(a){var t,s,r
if(!Array.isArray(a))return null
t=a.$flags|0
if((t&4)!==0)s="const, "
else if((t&2)!==0)s="unmodifiable, "
else s=(t&1)!==0?"fixed, ":""
r="Instance of '"+A.bE(a)+"'"
if(s==="")return r
return r+" ("+s+"length: "+a.length+")"}}
J.bU.prototype={}
J.av.prototype={
gl(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t,s=this,r=s.a,q=r.length
if(s.b!==q){r=A.bh(r)
throw A.h(r)}t=s.c
if(t>=q){s.d=null
return!1}s.d=r[t]
s.c=t+1
return!0},
$iG:1}
J.aC.prototype={
N(a,b){var t
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){t=B.b.gP(b)
if(this.gP(a)===t)return 0
if(this.gP(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gP(a){return a===0?1/a<0:a<0},
ak(a,b,c){if(B.b.N(b,c)>0)throw A.h(A.f8(b))
if(this.N(a,b)<0)return b
if(this.N(a,c)>0)return c
return a},
h(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gn(a){var t,s,r,q,p=a|0
if(a===p)return p&536870911
t=Math.abs(a)
s=Math.log(t)/0.6931471805599453|0
r=Math.pow(2,s)
q=t<1?t/r:r/t
return((q*9007199254740992|0)+(q*3542243181176521|0))*599197+s*1259&536870911},
a8(a,b){if((a|0)===a)if(b>=1)return a/b|0
return this.X(a,b)},
W(a,b){return(a|0)===a?a/b|0:this.X(a,b)},
X(a,b){var t=a/b
if(t>=-2147483648&&t<=2147483647)return t|0
if(t>0){if(t!==1/0)return Math.floor(t)}else if(t>-1/0)return Math.ceil(t)
throw A.h(A.ei("Result of truncating division is "+A.m(t)+": "+A.m(a)+" ~/ "+b))},
ag(a,b){var t
if(a>0)t=this.M(a,b)
else{t=b>31?31:b
t=a>>t>>>0}return t},
M(a,b){return b>31?0:a>>>b},
gp(a){return A.aa(u.H)},
$ie:1,
$iad:1}
J.aA.prototype={
gp(a){return A.aa(u.S)},
$ij:1,
$ia:1}
J.bs.prototype={
gp(a){return A.aa(u.i)},
$ij:1}
J.aD.prototype={
h(a){return a},
gn(a){var t,s,r
for(t=a.length,s=0,r=0;r<t;++r){s=s+a.charCodeAt(r)&536870911
s=s+((s&524287)<<10)&536870911
s^=s>>6}s=s+((s&67108863)<<3)&536870911
s^=s>>11
return s+((s&16383)<<15)&536870911},
gp(a){return A.aa(u.N)},
gj(a){return a.length},
$ij:1,
$iW:1}
A.X.prototype={
gu(a){return new A.aw(J.as(this.gE()),A.t(this).i("aw<1,2>"))},
gj(a){return J.af(this.gE())},
A(a,b){var t=A.t(this)
return A.cq(J.bj(this.gE(),b),t.c,t.y[1])},
C(a,b){return A.t(this).y[1].a(J.co(this.gE(),b))},
h(a){return J.at(this.gE())}}
A.aw.prototype={
k(){return this.a.k()},
gl(){return this.$ti.y[1].a(this.a.gl())},
$iG:1}
A.a0.prototype={
gE(){return this.a}}
A.b0.prototype={$id:1}
A.b_.prototype={
q(a,b){return this.$ti.y[1].a(J.dP(this.a,b))},
m(a,b,c){var t=this.$ti
J.dQ(this.a,b,t.c.a(t.y[1].a(c)))},
v(a,b,c,d,e){var t=this.$ti
J.dT(this.a,b,c,A.cq(t.i("c<2>").a(d),t.y[1],t.c),e)},
F(a,b,c,d){return this.v(0,b,c,d,0)},
$id:1,
$ii:1}
A.ax.prototype={
gE(){return this.a}}
A.bu.prototype={
h(a){return"LateInitializationError: "+this.a}}
A.c0.prototype={}
A.d.prototype={}
A.aG.prototype={
gu(a){return new A.a3(this,this.gj(0),this.$ti.i("a3<1>"))},
A(a,b){return A.c2(this,b,null,this.$ti.c)}}
A.aW.prototype={
gaa(){var t=J.af(this.a)
return t},
gai(){var t=J.af(this.a),s=this.b
if(s>t)return t
return s},
gj(a){var t=J.af(this.a),s=this.b
if(s>=t)return 0
return t-s},
C(a,b){var t=this,s=t.gai()+b
if(b<0||s>=t.gaa())throw A.h(A.cs(b,t.gj(0),t,"index"))
return J.co(t.a,s)},
A(a,b){var t=this
A.H(b,"count")
return A.c2(t.a,t.b+b,t.c,t.$ti.c)},
a3(a,b){var t,s,r=this,q=r.b,p=r.a,o=J.cH(p),n=o.gj(p),m=n-q
if(m<=0){p=r.$ti.c
return b?J.cW(0,p):J.cV(0,p)}t=A.e9(m,o.C(p,q),b,r.$ti.c)
for(s=1;s<m;++s){B.a.m(t,s,o.C(p,q+s))
if(o.gj(p)<n)throw A.h(A.bS(r))}return t}}
A.a3.prototype={
gl(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t,s=this,r=s.a,q=J.cH(r),p=q.gj(r)
if(s.b!==p)throw A.h(A.bS(r))
t=s.c
if(t>=p){s.d=null
return!1}s.d=q.C(r,t);++s.c
return!0},
$iG:1}
A.L.prototype={
A(a,b){A.au(b,"count",u.S)
A.H(b,"count")
return new A.L(this.a,this.b+b,A.t(this).i("L<1>"))},
gu(a){var t=this.a
return new A.aU(t.gu(t),this.b,A.t(this).i("aU<1>"))}}
A.ai.prototype={
gj(a){var t=this.a,s=t.gj(t)-this.b
if(s>=0)return s
return 0},
A(a,b){A.au(b,"count",u.S)
A.H(b,"count")
return new A.ai(this.a,this.b+b,this.$ti)},
$id:1}
A.aU.prototype={
k(){var t,s
for(t=this.a,s=0;s<this.b;++s)t.k()
this.b=0
return t.k()},
gl(){return this.a.gl()},
$iG:1}
A.a1.prototype={
gj(a){return J.af(this.a)},
C(a,b){return new A.I(b.ap(0,this.b),J.co(this.a,b))},
A(a,b){A.au(b,"count",u.S)
A.H(b,"count")
return new A.a1(J.bj(this.a,b),b+this.b,A.t(this).i("a1<1>"))},
gu(a){return new A.a2(J.as(this.a),this.b,A.t(this).i("a2<1>"))}}
A.ah.prototype={
A(a,b){A.au(b,"count",u.S)
A.H(b,"count")
return new A.ah(J.bj(this.a,b),this.b+b,this.$ti)},
$id:1}
A.a2.prototype={
k(){if(++this.c>=0&&this.a.k())return!0
this.c=-2
return!1},
gl(){var t=this.c
return t>=0?new A.I(this.b+t,this.a.gl()):A.bi(A.cS())},
$iG:1}
A.x.prototype={}
A.bd.prototype={}
A.I.prototype={$r:"+(1,2)",$s:1}
A.b5.prototype={$r:"+degree,frame(1,2)",$s:2}
A.b6.prototype={$r:"+floats,harmonics(1,2)",$s:3}
A.b7.prototype={$r:"+antialiased,degree,floats,frame,harmonics,id,toLayer(1,2,3,4,5,6,7)",$s:5}
A.ay.prototype={
h(a){return A.cv(this)},
$iaH:1}
A.az.prototype={
gj(a){return this.b.length},
al(a){return!1},
q(a,b){if(!this.al(b))return null
return this.b[this.a[b]]},
a0(a,b){var t,s,r,q,p=this
p.$ti.i("~(1,2)").a(b)
t=p.$keys
if(t==null){t=Object.keys(p.a)
p.$keys=t}t=t
s=p.b
for(r=t.length,q=0;q<r;++q)b.$2(t[q],s[q])}}
A.aP.prototype={}
A.c4.prototype={
B(a){var t,s,r=this,q=new RegExp(r.a).exec(a)
if(q==null)return null
t=Object.create(null)
s=r.b
if(s!==-1)t.arguments=q[s+1]
s=r.c
if(s!==-1)t.argumentsExpr=q[s+1]
s=r.d
if(s!==-1)t.expr=q[s+1]
s=r.e
if(s!==-1)t.method=q[s+1]
s=r.f
if(s!==-1)t.receiver=q[s+1]
return t}}
A.aN.prototype={
h(a){return"Null check operator used on a null value"}}
A.bt.prototype={
h(a){var t,s=this,r="NoSuchMethodError: method not found: '",q=s.b
if(q==null)return"NoSuchMethodError: "+s.a
t=s.c
if(t==null)return r+q+"' ("+s.a+")"
return r+q+"' on '"+t+"' ("+s.a+")"}}
A.bL.prototype={
h(a){var t=this.a
return t.length===0?"Error":"Error: "+t}}
A.bX.prototype={
h(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.bO.prototype={
h(a){var t,s=this.b
if(s!=null)return s
s=this.a
t=s!==null&&typeof s==="object"?s.stack:null
return this.b=t==null?"":t}}
A.R.prototype={
h(a){var t=this.constructor,s=t==null?null:t.name
return"Closure '"+A.dC(s==null?"unknown":s)+"'"},
$iaj:1,
gaq(){return this},
$C:"$1",
$R:1,
$D:null}
A.bm.prototype={$C:"$2",$R:2}
A.bJ.prototype={}
A.bH.prototype={
h(a){var t=this.$static_name
if(t==null)return"Closure of unknown static method"
return"Closure '"+A.dC(t)+"'"}}
A.ag.prototype={
D(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.ag))return!1
return this.$_target===b.$_target&&this.a===b.a},
gn(a){return(A.dy(this.a)^A.bD(this.$_target))>>>0},
h(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.bE(this.a)+"'")}}
A.bG.prototype={
h(a){return"RuntimeError: "+this.a}}
A.aF.prototype={
gj(a){return this.a},
q(a,b){var t,s,r,q,p=null
if(typeof b=="string"){t=this.b
if(t==null)return p
s=t[b]
r=s==null?p:s.b
return r}else if(typeof b=="number"&&(b&0x3fffffff)===b){q=this.c
if(q==null)return p
s=q[b]
r=s==null?p:s.b
return r}else return this.an(b)},
an(a){var t,s,r=this.d
if(r==null)return null
t=r[this.a1(a)]
s=this.a2(t,a)
if(s<0)return null
return t[s].b},
m(a,b,c){var t,s,r,q,p,o,n=this,m=A.t(n)
m.c.a(b)
m.y[1].a(c)
if(typeof b=="string"){t=n.b
n.S(t==null?n.b=n.K():t,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){s=n.c
n.S(s==null?n.c=n.K():s,b,c)}else{r=n.d
if(r==null)r=n.d=n.K()
q=n.a1(b)
p=r[q]
if(p==null)r[q]=[n.L(b,c)]
else{o=n.a2(p,b)
if(o>=0)p[o].b=c
else p.push(n.L(b,c))}}},
a0(a,b){var t,s,r=this
A.t(r).i("~(1,2)").a(b)
t=r.e
s=r.r
while(t!=null){b.$2(t.a,t.b)
if(s!==r.r)throw A.h(A.bS(r))
t=t.c}},
S(a,b,c){var t,s=A.t(this)
s.c.a(b)
s.y[1].a(c)
t=a[b]
if(t==null)a[b]=this.L(b,c)
else t.b=c},
L(a,b){var t=this,s=A.t(t),r=new A.bV(s.c.a(a),s.y[1].a(b))
if(t.e==null)t.e=t.f=r
else t.f=t.f.c=r;++t.a
t.r=t.r+1&1073741823
return r},
a1(a){return J.J(a)&1073741823},
a2(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.bR(a[s].a,b))return s
return-1},
h(a){return A.cv(this)},
K(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t}}
A.bV.prototype={}
A.ci.prototype={
$1(a){return this.a(a)},
$S:0}
A.cj.prototype={
$2(a,b){return this.a(a,b)},
$S:1}
A.ck.prototype={
$1(a){return this.a(A.be(a))},
$S:2}
A.E.prototype={
h(a){return this.Y(!1)},
Y(a){var t,s,r,q,p,o=this.ab(),n=this.J(),m=(a?"Record ":"")+"("
for(t=o.length,s="",r=0;r<t;++r,s=", "){m+=s
q=o[r]
if(typeof q=="string")m=m+q+": "
if(!(r<n.length))return A.b(n,r)
p=n[r]
m=a?m+A.d_(p):m+A.m(p)}m+=")"
return m.charCodeAt(0)==0?m:m},
ab(){var t,s=this.$s
while($.c7.length<=s)B.a.t($.c7,null)
t=$.c7[s]
if(t==null){t=this.a9()
B.a.m($.c7,s,t)}return t},
a9(){var t,s,r,q=this.$r,p=q.indexOf("("),o=q.substring(1,p),n=q.substring(p),m=n==="()"?0:n.replace(/[^,]/g,"").length+1,l=A.u(new Array(m),u.f)
for(t=0;t<m;++t)l[t]=t
if(o!==""){s=o.split(",")
t=s.length
for(r=m;t>0;){--r;--t
B.a.m(l,r,s[t])}}l=A.ea(l,!1,u.K)
l.$flags=3
return l}}
A.Y.prototype={
J(){return[this.a,this.b]},
D(a,b){if(b==null)return!1
return b instanceof A.Y&&this.$s===b.$s&&J.bR(this.a,b.a)&&J.bR(this.b,b.b)},
gn(a){return A.cY(this.$s,this.a,this.b,B.d)}}
A.ao.prototype={
J(){return this.a},
D(a,b){if(b==null)return!1
return b instanceof A.ao&&this.$s===b.$s&&A.er(this.a,b.a)},
gn(a){return A.cY(this.$s,A.ec(this.a),B.d,B.d)}}
A.T.prototype={
gp(a){return B.y},
Z(a,b,c){A.dm(a,b,c)
c=B.b.W(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
$ij:1,
$iT:1}
A.am.prototype={$iam:1}
A.aK.prototype={
ga_(a){if(((a.$flags|0)&2)!==0)return new A.ca(a.buffer)
else return a.buffer},
ac(a,b,c,d){var t=A.bF(b,0,c,d,null)
throw A.h(t)},
T(a,b,c,d){if(b>>>0!==b||b>c)this.ac(a,b,c,d)},
$io:1}
A.ca.prototype={
Z(a,b,c){var t=A.eb(this.a,b,c)
t.$flags=3
return t}}
A.bv.prototype={
gp(a){return B.z},
$ij:1}
A.r.prototype={
gj(a){return a.length},
af(a,b,c,d,e){var t,s,r=a.length
this.T(a,b,r,"start")
this.T(a,c,r,"end")
if(b>c)throw A.h(A.bF(b,0,c,null,null))
t=c-b
s=d.length
if(s-e<t)throw A.h(A.c1("Not enough elements"))
if(e!==0||s!==t)d=d.subarray(e,e+t)
a.set(d,b)},
$iz:1}
A.V.prototype={
q(a,b){A.O(b,a,a.length)
return a[b]},
m(a,b,c){A.bP(c)
a.$flags&2&&A.y(a)
A.O(b,a,a.length)
a[b]=c},
v(a,b,c,d,e){u.l.a(d)
a.$flags&2&&A.y(a,5)
if(u.h.b(d)){this.af(a,b,c,d,e)
return}this.R(a,b,c,d,e)},
F(a,b,c,d){return this.v(a,b,c,d,0)},
$id:1,
$ic:1,
$ii:1}
A.aJ.prototype={
m(a,b,c){A.a_(c)
a.$flags&2&&A.y(a)
A.O(b,a,a.length)
a[b]=c},
v(a,b,c,d,e){u.Y.a(d)
a.$flags&2&&A.y(a,5)
this.R(a,b,c,d,e)},
F(a,b,c,d){return this.v(a,b,c,d,0)},
$id:1,
$ic:1,
$ii:1}
A.U.prototype={
gp(a){return B.A},
$ij:1,
$iU:1,
$iw:1}
A.bw.prototype={
gp(a){return B.B},
$ij:1,
$icr:1}
A.bx.prototype={
gp(a){return B.C},
q(a,b){A.O(b,a,a.length)
return a[b]},
$ij:1}
A.by.prototype={
gp(a){return B.D},
q(a,b){A.O(b,a,a.length)
return a[b]},
$ij:1}
A.bz.prototype={
gp(a){return B.E},
q(a,b){A.O(b,a,a.length)
return a[b]},
$ij:1}
A.bA.prototype={
gp(a){return B.G},
q(a,b){A.O(b,a,a.length)
return a[b]},
$ij:1}
A.aL.prototype={
gp(a){return B.H},
q(a,b){A.O(b,a,a.length)
return a[b]},
$ij:1,
$icz:1}
A.aM.prototype={
gp(a){return B.I},
gj(a){return a.length},
q(a,b){A.O(b,a,a.length)
return a[b]},
$ij:1}
A.bB.prototype={
gp(a){return B.J},
gj(a){return a.length},
q(a,b){A.O(b,a,a.length)
return a[b]},
$ij:1}
A.b1.prototype={}
A.b2.prototype={}
A.b3.prototype={}
A.b4.prototype={}
A.D.prototype={
i(a){return A.bc(v.typeUniverse,this,a)},
G(a){return A.de(v.typeUniverse,this,a)}}
A.bN.prototype={}
A.c8.prototype={
h(a){return A.A(this.a,null)}}
A.bM.prototype={
h(a){return this.a}}
A.b8.prototype={}
A.a7.prototype={
gl(){var t=this.b
return t==null?this.$ti.c.a(t):t},
ae(a,b){var t,s,r
a=A.a_(a)
b=b
t=this.a
for(;;)try{s=t(this,a,b)
return s}catch(r){b=r
a=1}},
k(){var t,s,r,q,p=this,o=null,n=0
for(;;){t=p.d
if(t!=null)try{if(t.k()){p.b=t.gl()
return!0}else p.d=null}catch(s){o=s
n=1
p.d=null}r=p.ae(n,o)
if(1===r)return!0
if(0===r){p.b=null
q=p.e
if(q==null||q.length===0){p.a=A.d8
return!1}if(0>=q.length)return A.b(q,-1)
p.a=q.pop()
n=0
o=null
continue}if(2===r){n=0
o=null
continue}if(3===r){o=p.c
p.c=null
q=p.e
if(q==null||q.length===0){p.b=null
p.a=A.d8
throw o
return!1}if(0>=q.length)return A.b(q,-1)
p.a=q.pop()
n=1
continue}throw A.h(A.c1("sync*"))}return!1},
ar(a){var t,s,r=this
if(a instanceof A.a6){t=a.a()
s=r.e
if(s==null)s=r.e=[]
B.a.t(s,r.a)
r.a=t
return 2}else{r.d=J.as(a)
return 2}},
$iG:1}
A.a6.prototype={
gu(a){return new A.a7(this.a(),this.$ti.i("a7<1>"))}}
A.f.prototype={
gu(a){return new A.a3(a,this.gj(a),A.P(a).i("a3<f.E>"))},
C(a,b){return this.q(a,b)},
A(a,b){return A.c2(a,b,null,A.P(a).i("f.E"))},
am(a,b,c,d){var t,s,r=A.P(a)
r.i("f.E?").a(d)
t=d==null?r.i("f.E").a(d):d
A.cw(b,c,this.gj(a))
for(s=b;s<c;++s)this.m(a,s,t)},
v(a,b,c,d,e){var t,s,r,q,p
A.P(a).i("c<f.E>").a(d)
A.cw(b,c,this.gj(a))
t=c-b
if(t===0)return
A.H(e,"skipCount")
if(u.j.b(d)){s=e
r=d}else{r=J.bj(d,e).a3(0,!1)
s=0}if(s+t>r.length)throw A.h(A.cT())
if(s<b)for(q=t-1;q>=0;--q){p=s+q
if(!(p<r.length))return A.b(r,p)
this.m(a,b+q,r[p])}else for(q=0;q<t;++q){p=s+q
if(!(p<r.length))return A.b(r,p)
this.m(a,b+q,r[p])}},
F(a,b,c,d){return this.v(a,b,c,d,0)},
a4(a,b,c){A.P(a).i("c<f.E>").a(c)
this.F(a,b,b+c.length,c)},
h(a){return A.cU(a,"[","]")}}
A.aI.prototype={
gj(a){return this.a},
h(a){return A.cv(this)},
$iaH:1}
A.bW.prototype={
$2(a,b){var t,s=this.a
if(!s.a)this.b.a+=", "
s.a=!1
s=this.b
t=A.m(a)
s.a=(s.a+=t)+": "
t=A.m(b)
s.a+=t},
$S:3}
A.p.prototype={}
A.bk.prototype={
h(a){var t=this.a
if(t!=null)return"Assertion failed: "+A.bT(t)
return"Assertion failed"}}
A.aX.prototype={}
A.Q.prototype={
gI(){return"Invalid argument"+(!this.a?"(s)":"")},
gH(){return""},
h(a){var t=this,s=t.c,r=s==null?"":" ("+s+")",q=t.d,p=q==null?"":": "+A.m(q),o=t.gI()+r+p
if(!t.a)return o
return o+t.gH()+": "+A.bT(t.gO())},
gO(){return this.b}}
A.aO.prototype={
gO(){return A.dj(this.b)},
gI(){return"RangeError"},
gH(){var t,s=this.e,r=this.f
if(s==null)t=r!=null?": Not less than or equal to "+A.m(r):""
else if(r==null)t=": Not greater than or equal to "+A.m(s)
else if(r>s)t=": Not in inclusive range "+A.m(s)+".."+A.m(r)
else t=r<s?": Valid value range is empty":": Only valid value is "+A.m(s)
return t}}
A.bo.prototype={
gO(){return A.a_(this.b)},
gI(){return"RangeError"},
gH(){if(A.a_(this.b)<0)return": index must not be negative"
var t=this.f
if(t===0)return": no indices are valid"
return": index should be less than "+t},
gj(a){return this.f}}
A.aZ.prototype={
h(a){return"Unsupported operation: "+this.a}}
A.bK.prototype={
h(a){return"UnimplementedError: "+this.a}}
A.an.prototype={
h(a){return"Bad state: "+this.a}}
A.bn.prototype={
h(a){var t=this.a
if(t==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.bT(t)+"."}}
A.aV.prototype={
h(a){return"Stack Overflow"},
$ip:1}
A.c.prototype={
a3(a,b){var t=A.cX(this,A.t(this).i("c.E"))
t.$flags=1
return t},
gj(a){var t,s=this.gu(this)
for(t=0;s.k();)++t
return t},
A(a,b){return A.ee(this,b,A.t(this).i("c.E"))},
C(a,b){var t,s
A.H(b,"index")
t=this.gu(this)
for(s=b;t.k();)s=s.a6(0,1)
throw A.h(A.cs(b,b.a6(0,s),this,"index"))},
h(a){return A.e5(this,"(",")")}}
A.a4.prototype={
gn(a){return A.l.prototype.gn.call(this,0)},
h(a){return"null"}}
A.l.prototype={$il:1,
D(a,b){return this===b},
gn(a){return A.bD(this)},
h(a){return"Instance of '"+A.bE(this)+"'"},
gp(a){return A.fc(this)},
toString(){return this.h(this)}}
A.bI.prototype={
gj(a){return this.a.length},
h(a){var t=this.a
return t.charCodeAt(0)==0?t:t}}
A.aR.prototype={}
A.aQ.prototype={}
A.aT.prototype={}
A.aS.prototype={}
A.bY.prototype={
a5(a){var t
A:{if(a instanceof A.aQ){t=this.U(a)
break A}if(a instanceof A.aT){t=this.V(a)
break A}t=null}return t},
U(a){return new A.a6(this.ad(a),u.R)},
ad(a){var t=this
return function(){var s=a
var r=0,q=2,p=[],o,n,m,l,k,j,i,h,g,f,e,d,c,b,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5
return function $async$U(c6,c7,c8){if(c7===1){p.push(c8)
r=q}for(;;)A:switch(r){case 0:c5=A.e8(u.S,u.W)
for(o=s.b,n=o.length,m=u.z,l=0;k=o.length,l<k;o.length===n||(0,A.bh)(o),++l){k=o[l].a
j=k[5]
i=k[2]
h=k[4]
B:{g=i!=null
f=!1
if(g){f=h!=null
e=i
d=h}else{d=null
e=null}if(f){c=g?d:h
k=new A.b6(e,c==null?m.a(c):c)
break B}f=t.c.q(0,j)
k=f==null?A.bi(A.c1("the splat tile "+k[5]+" is not held")):f
break B}c5.m(0,j,k)}t.c=c5
for(b=0,c=0,l=0;l<o.length;o.length===k||(0,A.bh)(o),++l){n=o[l].a
b+=c5.q(0,n[5]).a.length/16|0
c+=c5.q(0,n[5]).b.length}t.b=s.a
t.d=new Float32Array(b*16)
t.e=new Float32Array(c)
t.f=new Uint32Array(b)
t.r=new Uint32Array(b)
n=A.u([],u.D)
for(m=o.length,l=0;l<o.length;o.length===m||(0,A.bh)(o),++l){k=o[l].a
j=k[3]
n.push(new A.b5(k[1],j))}t.w=n
o=A.e1(o,0,u.q),n=J.as(o.a),m=o.b,o=new A.a2(n,m,A.t(o).i("a2<1>")),k=u.n,a0=0,a1=0
case 3:if(!o.k()){r=4
break}j=o.c
j=j>=0?new A.I(m+j,n.gl()):A.bi(A.cS())
a2=j.a
j=j.b.a
a3=c5.q(0,j[5])
a4=a3.a
a5=a3.b
f=a4.length
a6=f/16|0
a7=a6===0?0:B.b.a8(a5.length,a6)
a8=j[6]
a9=a8.length,b0=0
case 5:if(!(b0<a6)){r=6
break}b1=b0*16
b2=a0+b0
b3=b2*16
if(!(b1<f)){A.b(a4,b1)
r=1
break}b4=a4[b1]
b5=b1+1
if(!(b5<f)){A.b(a4,b5)
r=1
break}b6=a4[b5]
b5=b1+2
if(!(b5<f)){A.b(a4,b5)
r=1
break}b7=a4[b5]
b5=t.d
if(0>=a9){A.b(a8,0)
r=1
break}b8=a8[0]
if(4>=a9){A.b(a8,4)
r=1
break}b9=a8[4]
if(8>=a9){A.b(a8,8)
r=1
break}c0=a8[8]
if(12>=a9){A.b(a8,12)
r=1
break}c1=a8[12]
b5.$flags&2&&A.y(b5)
c2=b5.length
if(!(b3<c2)){A.b(b5,b3)
r=1
break}b5[b3]=b8*b4+b9*b6+c0*b7+c1
c1=b3+1
c0=a8[1]
b9=a8[5]
b8=a8[9]
if(13>=a9){A.b(a8,13)
r=1
break}c3=a8[13]
if(!(c1<c2)){A.b(b5,c1)
r=1
break}b5[c1]=c0*b4+b9*b6+b8*b7+c3
c3=b3+2
b8=a8[2]
b9=a8[6]
c0=a8[10]
if(14>=a9){A.b(a8,14)
r=1
break}c1=a8[14]
if(!(c3<c2)){A.b(b5,c3)
r=1
break}b5[c3]=b8*b4+b9*b6+c0*b7+c1
c1=b3+3
c0=b1+3
if(!(c0<f)){A.b(a4,c0)
r=1
break}c0=a4[c0]
if(!(c1<c2)){A.b(b5,c1)
r=1
break}b5[c1]=c0
for(c4=4;c4<8;++c4){b8=b3+c4
b9=b1+c4
if(!(b9<f)){A.b(a4,b9)
r=1
break A}b9=a4[b9]
if(!(b8<c2)){A.b(b5,b8)
r=1
break A}b5[b8]=b9}b5=b1+8
if(!(b5<f)){A.b(a4,b5)
r=1
break}b5=a4[b5]
b8=b1+9
if(!(b8<f)){A.b(a4,b8)
r=1
break}b8=a4[b8]
b9=b1+10
if(!(b9<f)){A.b(a4,b9)
r=1
break}b9=a4[b9]
c0=b1+11
if(!(c0<f)){A.b(a4,c0)
r=1
break}c0=a4[c0]
c1=b1+12
if(!(c1<f)){A.b(a4,c1)
r=1
break}c1=a4[c1]
c2=b1+13
if(!(c2<f)){A.b(a4,c2)
r=1
break}c2=new A.bZ(A.u([b5,b8,b9,b8,c0,c1,b9,c1,a4[c2]],k),a8)
c1=t.d
B.c.m(c1,b3+8,c2.$2(0,0))
B.c.m(c1,b3+9,c2.$2(0,1))
B.c.m(c1,b3+10,c2.$2(0,2))
B.c.m(c1,b3+11,c2.$2(1,1))
B.c.m(c1,b3+12,c2.$2(1,2))
B.c.m(c1,b3+13,c2.$2(2,2))
c2=b3+14
b5=j[0]?1:0
c1.$flags&2&&A.y(c1)
b8=c1.length
if(!(c2<b8)){A.b(c1,c2)
r=1
break}c1[c2]=b5
b5=b3+15
if(!(b5<b8)){A.b(c1,b5)
r=1
break}c1[b5]=0
b5=t.f
b5.$flags&2&&A.y(b5)
if(!(b2>=0&&b2<b5.length)){A.b(b5,b2)
r=1
break}b5[b2]=a2
b5=t.r
b5.$flags&2&&A.y(b5)
if(!(b2<b5.length)){A.b(b5,b2)
r=1
break}b5[b2]=a1+b0*a7;++b0
r=b0%65536===0?7:8
break
case 7:r=9
return c6.b=null,1
case 9:case 8:r=5
break
case 6:B.c.a4(t.e,a1,a5)
a0+=a6
a1+=a5.length
r=3
break
case 4:c5=t.b
o=new Float32Array(0)
r=10
return c6.b=new A.aS(c5,0,o,null),1
case 10:case 1:return 0
case 2:return c6.c=p.at(-1),3}}}},
V(a){return new A.a6(this.ah(a),u.R)},
ah(a){var t=this
return function(){var s=a
var r=0,q=2,p=[],o,n,m,l,k,j,i,h,g,f,e,d,c,b,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4
return function $async$V(d5,d6,d7){if(d6===1){p.push(d7)
r=q}for(;;)A:switch(r){case 0:d0=t.d.length/16|0
d1=new Float32Array(1)
d2=J.dR(B.c.ga_(d1),0,null)
d3=new Uint32Array(d0)
d4=new Uint32Array(d0)
o=s.a,n=s.b,m=s.c,l=d2.length,k=0
case 3:if(!(k<d0)){r=4
break}j=k*16
i=t.d
h=i.length
if(!(j<h)){A.b(i,j)
r=1
break}g=i[j]-o
f=j+1
if(!(f<h)){A.b(i,f)
r=1
break}e=i[f]-n
f=j+2
if(!(f<h)){A.b(i,f)
r=1
break}d=i[f]-m
if(0>=1){A.b(d1,0)
r=1
break}d1[0]=g*g+e*e+d*d
if(0>=l){A.b(d2,0)
r=1
break}f=d2[0]
if(!(k<d0)){A.b(d3,k)
r=1
break}d3[k]=4294967294-f
if(!(k<d0)){A.b(d4,k)
r=1
break}d4[k]=k;++k
r=k%65536===0?5:6
break
case 5:r=7
return d5.b=null,1
case 7:case 6:r=3
break
case 4:c=new Uint32Array(d0)
b=new Uint32Array(d0)
a0=new Uint32Array(256)
a1=0
case 8:if(!(a1<32)){r=10
break}B.w.am(a0,0,256,0)
for(l=d3.length,k=0;k<d0;++k){if(!(k<l)){A.b(d3,k)
r=1
break A}i=B.b.M(d3[k],a1)&255
h=a0[i]
if(!(i<256)){A.b(a0,i)
r=1
break A}a0[i]=h+1}for(a3=0,a4=0;a4<256;++a4){a5=a0[a4]
if(!(a4<256)){A.b(a0,a4)
r=1
break A}a0[a4]=a3
a3+=a5}for(i=c.$flags|0,h=d4.length,f=b.$flags|0,k=0;k<d0;++k){if(!(k<l)){A.b(d3,k)
r=1
break A}a4=B.b.M(d3[k],a1)&255
a6=a0[a4]
if(!(a4<256)){A.b(a0,a4)
r=1
break A}a0[a4]=a6+1
a7=d3[k]
i&2&&A.y(c)
if(!(a6<c.length)){A.b(c,a6)
r=1
break A}c[a6]=a7
if(!(k<h)){A.b(d4,k)
r=1
break A}a7=d4[k]
f&2&&A.y(b)
if(!(a6<b.length)){A.b(b,a6)
r=1
break A}b[a6]=a7}r=11
return d5.b=null,1
case 11:case 9:a1+=8,a2=b,b=d4,d4=a2,a2=c,c=d3,d3=a2
r=8
break
case 10:l=d0*16
a8=new Float32Array(l)
i=d4.length,h=t.x,f=h.$flags|0,k=0
case 12:if(!(k<d0)){r=13
break}if(!(k<i)){A.b(d4,k)
r=1
break}a9=d4[k]
b0=a9*16
b1=k*16
B.c.v(a8,b1,b1+16,t.d,b0)
a7=b1+4
b2=t.d
b3=b0+4
b4=b2.length
if(!(b3<b4)){A.b(b2,b3)
r=1
break}b5=b2[b3]
b3=b0+5
if(!(b3<b4)){A.b(b2,b3)
r=1
break}b6=b2[b3]
b3=b0+6
if(!(b3<b4)){A.b(b2,b3)
r=1
break}b7=b2[b3]
b3=t.w
b8=t.f
if(!(a9<b8.length)){A.b(b8,a9)
r=1
break}b8=b8[a9]
if(!(b8>=0&&b8<b3.length)){A.b(b3,b8)
r=1
break}b9=b3[b8]
c0=b9.b
c1=b9.a
if(!(b0<b4)){A.b(b2,b0)
r=1
break}c2=b2[b0]-o
b8=b0+1
if(!(b8<b4)){A.b(b2,b8)
r=1
break}c3=b2[b8]-n
b8=b0+2
if(!(b8<b4)){A.b(b2,b8)
r=1
break}c4=b2[b8]-m
b8=c0.length
if(0>=b8){A.b(c0,0)
r=1
break}b2=c0[0]
if(3>=b8){A.b(c0,3)
r=1
break}b4=c0[3]
if(6>=b8){A.b(c0,6)
r=1
break}c5=b2*c2+b4*c3+c0[6]*c4
b4=c0[1]
b2=c0[4]
if(7>=b8){A.b(c0,7)
r=1
break}c6=b4*c2+b2*c3+c0[7]*c4
b2=c0[2]
b4=c0[5]
if(8>=b8){A.b(c0,8)
r=1
break}c7=b2*c2+b4*c3+c0[8]*c4
c8=c5*c5+c6*c6+c7*c7
if(c1>0&&c8>0){c9=1/Math.sqrt(c8)
f&2&&A.y(h)
h[0]=b5
h[1]=b6
h[2]=b7
b2=t.e
b3=t.r
if(!(a9<b3.length)){A.b(b3,a9)
r=1
break}A.f7(b2,b3[a9],c1,c5*c9,c6*c9,c7*c9,h)
b5=h[0]
b6=h[1]
b7=h[2]}b2=A.cy(b5)
if(!(a7<l)){A.b(a8,a7)
r=1
break}a8[a7]=b2
b2=a7+1
b3=A.cy(b6)
if(!(b2<l)){A.b(a8,b2)
r=1
break}a8[b2]=b3
a7+=2
b3=A.cy(b7)
if(!(a7<l)){A.b(a8,a7)
r=1
break}a8[a7]=b3
b3=b1+7
if(!(b3<l)){A.b(a8,b3)
r=1
break}a8[b3]=0;++k
r=k%65536===0?14:15
break
case 14:r=16
return d5.b=null,1
case 16:case 15:r=12
break
case 13:o=t.b
r=17
return d5.b=new A.aS(o,d0,a8,null),1
case 17:case 1:return 0
case 2:return d5.c=p.at(-1),3}}}}}
A.bZ.prototype={
$2(a,b){var t,s,r,q,p,o,n,m,l,k
for(t=this.b,s=t.length,r=this.a,q=0,p=0;p<3;++p){for(o=p*3,n=0,m=0;m<3;++m){l=o+m
if(!(l<9))return A.b(r,l)
l=r[l]
k=m*4+b
if(!(k<s))return A.b(t,k)
n+=l*t[k]}o=p*4+a
if(!(o<s))return A.b(t,o)
q+=t[o]*n}return q},
$S:4}
A.cn.prototype={
$1(a){var t,s=A.cC(a).data
s.toString
t=this.a.aj(A.cC(s))
this.b.postMessage(t.a,t.b)},
$S:5}
A.c_.prototype={
aj(a){var t,s,r,q,p,o,n=null
try{n=A.f0(this.a,a)}catch(r){t=A.ft(r)
s=A.fd(r)
q={error:A.m(t)+"\n"+A.m(s)}
p=A.u([],u.O)
return new A.I(q,p)}if(n==null||u.r.a(a.tiles)!=null)return new A.I({},A.u([],u.O))
q=n
o=q.c
if(o==null)o=q.d.av().au(0,0,q.b*16)
return new A.I({generation:n.a,count:n.b,records:o},A.u([u.a.a(B.c.ga_(o))],u.O))}}
A.cc.prototype={
$2(a,b){var t,s=this.a+a*3,r=this.b,q=r[0],p=this.c,o=p.length
if(!(s<o))return A.b(p,s)
t=p[s]
r.$flags&2&&A.y(r)
r[0]=q+b*t
t=r[1]
q=s+1
if(!(q<o))return A.b(p,q)
r[1]=t+b*p[q]
q=r[2]
t=s+2
if(!(t<o))return A.b(p,t)
r[2]=q+b*p[t]},
$S:6};(function aliases(){var t=J.S.prototype
t.a7=t.h
t=A.f.prototype
t.R=t.v})();(function inheritance(){var t=hunkHelpers.mixin,s=hunkHelpers.inherit,r=hunkHelpers.inheritMany
s(A.l,null)
r(A.l,[A.ct,J.bp,A.aP,J.av,A.c,A.aw,A.p,A.c0,A.a3,A.aU,A.a2,A.x,A.E,A.ay,A.c4,A.bX,A.bO,A.R,A.aI,A.bV,A.ca,A.D,A.bN,A.c8,A.a7,A.f,A.aV,A.a4,A.bI,A.aR,A.aS,A.bY,A.c_])
r(J.bp,[J.br,J.aB,J.aE,J.ak,J.al,J.aC,J.aD])
r(J.aE,[J.S,J.n,A.T,A.aK])
r(J.S,[J.bC,J.aY,J.K])
s(J.bq,A.aP)
s(J.bU,J.n)
r(J.aC,[J.aA,J.bs])
r(A.c,[A.X,A.d,A.L,A.a1,A.a6])
r(A.X,[A.a0,A.bd])
s(A.b0,A.a0)
s(A.b_,A.bd)
s(A.ax,A.b_)
r(A.p,[A.bu,A.aX,A.bt,A.bL,A.bG,A.bM,A.bk,A.Q,A.aZ,A.bK,A.an,A.bn])
s(A.aG,A.d)
s(A.aW,A.aG)
s(A.ai,A.L)
s(A.ah,A.a1)
r(A.E,[A.Y,A.ao])
r(A.Y,[A.I,A.b5,A.b6])
s(A.b7,A.ao)
s(A.az,A.ay)
s(A.aN,A.aX)
r(A.R,[A.bm,A.bJ,A.ci,A.ck,A.cn])
r(A.bJ,[A.bH,A.ag])
s(A.aF,A.aI)
r(A.bm,[A.cj,A.bW,A.bZ,A.cc])
s(A.am,A.T)
r(A.aK,[A.bv,A.r])
r(A.r,[A.b1,A.b3])
s(A.b2,A.b1)
s(A.V,A.b2)
s(A.b4,A.b3)
s(A.aJ,A.b4)
r(A.V,[A.U,A.bw])
r(A.aJ,[A.bx,A.by,A.bz,A.bA,A.aL,A.aM,A.bB])
s(A.b8,A.bM)
r(A.Q,[A.aO,A.bo])
r(A.aR,[A.aQ,A.aT])
t(A.bd,A.f)
t(A.b1,A.f)
t(A.b2,A.x)
t(A.b3,A.f)
t(A.b4,A.x)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{a:"int",e:"double",ad:"num",W:"String",bf:"bool",a4:"Null",i:"List",l:"Object",aH:"Map",k:"JSObject"},mangledNames:{},types:["@(@)","@(@,W)","@(W)","~(l?,l?)","e(a,a)","a4(k)","~(a,e)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.I&&a.b(c.a)&&b.b(c.b),"2;degree,frame":(a,b)=>c=>c instanceof A.b5&&a.b(c.a)&&b.b(c.b),"2;floats,harmonics":(a,b)=>c=>c instanceof A.b6&&a.b(c.a)&&b.b(c.b),"7;antialiased,degree,floats,frame,harmonics,id,toLayer":a=>b=>b instanceof A.b7&&A.fo(a,b.a)}}
A.ey(v.typeUniverse,JSON.parse('{"K":"S","bC":"S","aY":"S","fx":"T","n":{"i":["1"],"d":["1"],"k":[],"c":["1"]},"br":{"bf":[],"j":[]},"aB":{"j":[]},"aE":{"k":[]},"S":{"k":[]},"bq":{"aP":[]},"bU":{"n":["1"],"i":["1"],"d":["1"],"k":[],"c":["1"]},"av":{"G":["1"]},"aC":{"e":[],"ad":[]},"aA":{"e":[],"a":[],"ad":[],"j":[]},"bs":{"e":[],"ad":[],"j":[]},"aD":{"W":[],"j":[]},"X":{"c":["2"]},"aw":{"G":["2"]},"a0":{"X":["1","2"],"c":["2"],"c.E":"2"},"b0":{"a0":["1","2"],"X":["1","2"],"d":["2"],"c":["2"],"c.E":"2"},"b_":{"f":["2"],"i":["2"],"X":["1","2"],"d":["2"],"c":["2"]},"ax":{"b_":["1","2"],"f":["2"],"i":["2"],"X":["1","2"],"d":["2"],"c":["2"],"f.E":"2","c.E":"2"},"bu":{"p":[]},"d":{"c":["1"]},"aG":{"d":["1"],"c":["1"]},"aW":{"aG":["1"],"d":["1"],"c":["1"],"c.E":"1"},"a3":{"G":["1"]},"L":{"c":["1"],"c.E":"1"},"ai":{"L":["1"],"d":["1"],"c":["1"],"c.E":"1"},"aU":{"G":["1"]},"a1":{"c":["+(a,1)"],"c.E":"+(a,1)"},"ah":{"a1":["1"],"d":["+(a,1)"],"c":["+(a,1)"],"c.E":"+(a,1)"},"a2":{"G":["+(a,1)"]},"I":{"Y":[],"E":[]},"b5":{"Y":[],"E":[]},"b6":{"Y":[],"E":[]},"b7":{"ao":[],"E":[]},"ay":{"aH":["1","2"]},"az":{"ay":["1","2"],"aH":["1","2"]},"aN":{"p":[]},"bt":{"p":[]},"bL":{"p":[]},"R":{"aj":[]},"bm":{"aj":[]},"bJ":{"aj":[]},"bH":{"aj":[]},"ag":{"aj":[]},"bG":{"p":[]},"aF":{"aI":["1","2"],"aH":["1","2"]},"Y":{"E":[]},"ao":{"E":[]},"U":{"V":[],"w":[],"f":["e"],"r":["e"],"i":["e"],"z":["e"],"d":["e"],"k":[],"o":[],"c":["e"],"x":["e"],"j":[],"f.E":"e"},"T":{"k":[],"j":[]},"am":{"T":[],"k":[],"j":[]},"aK":{"k":[],"o":[]},"bv":{"k":[],"o":[],"j":[]},"r":{"z":["1"],"k":[],"o":[]},"V":{"f":["e"],"r":["e"],"i":["e"],"z":["e"],"d":["e"],"k":[],"o":[],"c":["e"],"x":["e"]},"aJ":{"f":["a"],"r":["a"],"i":["a"],"z":["a"],"d":["a"],"k":[],"o":[],"c":["a"],"x":["a"]},"bw":{"V":[],"cr":[],"f":["e"],"r":["e"],"i":["e"],"z":["e"],"d":["e"],"k":[],"o":[],"c":["e"],"x":["e"],"j":[],"f.E":"e"},"bx":{"f":["a"],"r":["a"],"i":["a"],"z":["a"],"d":["a"],"k":[],"o":[],"c":["a"],"x":["a"],"j":[],"f.E":"a"},"by":{"f":["a"],"r":["a"],"i":["a"],"z":["a"],"d":["a"],"k":[],"o":[],"c":["a"],"x":["a"],"j":[],"f.E":"a"},"bz":{"f":["a"],"r":["a"],"i":["a"],"z":["a"],"d":["a"],"k":[],"o":[],"c":["a"],"x":["a"],"j":[],"f.E":"a"},"bA":{"f":["a"],"r":["a"],"i":["a"],"z":["a"],"d":["a"],"k":[],"o":[],"c":["a"],"x":["a"],"j":[],"f.E":"a"},"aL":{"cz":[],"f":["a"],"r":["a"],"i":["a"],"z":["a"],"d":["a"],"k":[],"o":[],"c":["a"],"x":["a"],"j":[],"f.E":"a"},"aM":{"f":["a"],"r":["a"],"i":["a"],"z":["a"],"d":["a"],"k":[],"o":[],"c":["a"],"x":["a"],"j":[],"f.E":"a"},"bB":{"f":["a"],"r":["a"],"i":["a"],"z":["a"],"d":["a"],"k":[],"o":[],"c":["a"],"x":["a"],"j":[],"f.E":"a"},"bM":{"p":[]},"b8":{"p":[]},"a7":{"G":["1"]},"a6":{"c":["1"],"c.E":"1"},"aI":{"aH":["1","2"]},"e":{"ad":[]},"a":{"ad":[]},"i":{"d":["1"],"c":["1"]},"bk":{"p":[]},"aX":{"p":[]},"Q":{"p":[]},"aO":{"p":[]},"bo":{"p":[]},"aZ":{"p":[]},"bK":{"p":[]},"an":{"p":[]},"bn":{"p":[]},"aV":{"p":[]},"aQ":{"aR":[]},"aT":{"aR":[]},"dW":{"o":[]},"e4":{"i":["a"],"d":["a"],"o":[],"c":["a"]},"eh":{"i":["a"],"d":["a"],"o":[],"c":["a"]},"eg":{"i":["a"],"d":["a"],"o":[],"c":["a"]},"e2":{"i":["a"],"d":["a"],"o":[],"c":["a"]},"ef":{"i":["a"],"d":["a"],"o":[],"c":["a"]},"e3":{"i":["a"],"d":["a"],"o":[],"c":["a"]},"cz":{"i":["a"],"d":["a"],"o":[],"c":["a"]},"w":{"i":["e"],"d":["e"],"o":[],"c":["e"]},"cr":{"i":["e"],"d":["e"],"o":[],"c":["e"]}}'))
A.ex(v.typeUniverse,JSON.parse('{"bd":2,"r":1}'))
var u=(function rtii(){var t=A.cf
return{X:t("d<@>"),C:t("p"),z:t("w"),Z:t("aj"),l:t("c<e>"),U:t("c<@>"),Y:t("c<a>"),O:t("n<k>"),f:t("n<l>"),D:t("n<+degree,frame(a,w)>"),e:t("n<+antialiased,degree,floats,frame,harmonics,id,toLayer(bf,a,w?,w,w?,a,w)>"),s:t("n<W>"),n:t("n<e>"),b:t("n<@>"),T:t("aB"),m:t("k"),g:t("K"),p:t("z<@>"),k:t("i<k>"),j:t("i<@>"),a:t("am"),E:t("U"),h:t("V"),P:t("a4"),K:t("l"),L:t("fy"),F:t("+()"),W:t("+floats,harmonics(w,w)"),q:t("+antialiased,degree,floats,frame,harmonics,id,toLayer(bf,a,w?,w,w?,a,w)"),N:t("W"),t:t("j"),o:t("aY"),R:t("a6<aS?>"),y:t("bf"),i:t("e"),S:t("a"),V:t("cR<a4>?"),r:t("n<l?>?"),A:t("k?"),J:t("U?"),Q:t("l?"),v:t("W?"),u:t("bf?"),I:t("e?"),w:t("a?"),x:t("ad?"),H:t("ad")}})();(function constants(){var t=hunkHelpers.makeConstList
B.p=J.bp.prototype
B.a=J.n.prototype
B.b=J.aA.prototype
B.q=J.aC.prototype
B.r=J.K.prototype
B.t=J.aE.prototype
B.c=A.U.prototype
B.w=A.aL.prototype
B.i=J.bC.prototype
B.e=J.aY.prototype
B.f=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.j=function() {
  var toStringFunction = Object.prototype.toString;
  function getTag(o) {
    var s = toStringFunction.call(o);
    return s.substring(8, s.length - 1);
  }
  function getUnknownTag(object, tag) {
    if (/^HTML[A-Z].*Element$/.test(tag)) {
      var name = toStringFunction.call(object);
      if (name == "[object Object]") return null;
      return "HTMLElement";
    }
  }
  function getUnknownTagGenericBrowser(object, tag) {
    if (object instanceof HTMLElement) return "HTMLElement";
    return getUnknownTag(object, tag);
  }
  function prototypeForTag(tag) {
    if (typeof window == "undefined") return null;
    if (typeof window[tag] == "undefined") return null;
    var constructor = window[tag];
    if (typeof constructor != "function") return null;
    return constructor.prototype;
  }
  function discriminator(tag) { return null; }
  var isBrowser = typeof HTMLElement == "function";
  return {
    getTag: getTag,
    getUnknownTag: isBrowser ? getUnknownTagGenericBrowser : getUnknownTag,
    prototypeForTag: prototypeForTag,
    discriminator: discriminator };
}
B.o=function(getTagFallback) {
  return function(hooks) {
    if (typeof navigator != "object") return hooks;
    var userAgent = navigator.userAgent;
    if (typeof userAgent != "string") return hooks;
    if (userAgent.indexOf("DumpRenderTree") >= 0) return hooks;
    if (userAgent.indexOf("Chrome") >= 0) {
      function confirm(p) {
        return typeof window == "object" && window[p] && window[p].name == p;
      }
      if (confirm("Window") && confirm("HTMLElement")) return hooks;
    }
    hooks.getTag = getTagFallback;
  };
}
B.k=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.n=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Firefox") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "GeoGeolocation": "Geolocation",
    "Location": "!Location",
    "WorkerMessageEvent": "MessageEvent",
    "XMLDocument": "!Document"};
  function getTagFirefox(o) {
    var tag = getTag(o);
    return quickMap[tag] || tag;
  }
  hooks.getTag = getTagFirefox;
}
B.m=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Trident/") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "HTMLDDElement": "HTMLElement",
    "HTMLDTElement": "HTMLElement",
    "HTMLPhraseElement": "HTMLElement",
    "Position": "Geoposition"
  };
  function getTagIE(o) {
    var tag = getTag(o);
    var newTag = quickMap[tag];
    if (newTag) return newTag;
    if (tag == "Object") {
      if (window.DataView && (o instanceof window.DataView)) return "DataView";
    }
    return tag;
  }
  function prototypeForTagIE(tag) {
    var constructor = window[tag];
    if (constructor == null) return null;
    return constructor.prototype;
  }
  hooks.getTag = getTagIE;
  hooks.prototypeForTag = prototypeForTagIE;
}
B.l=function(hooks) {
  var getTag = hooks.getTag;
  var prototypeForTag = hooks.prototypeForTag;
  function getTagFixed(o) {
    var tag = getTag(o);
    if (tag == "Document") {
      if (!!o.xmlVersion) return "!Document";
      return "!HTMLDocument";
    }
    return tag;
  }
  function prototypeForTagFixed(tag) {
    if (tag == "Document") return null;
    return prototypeForTag(tag);
  }
  hooks.getTag = getTagFixed;
  hooks.prototypeForTag = prototypeForTagFixed;
}
B.h=function(hooks) { return hooks; }

B.d=new A.c0()
B.u=t([],u.D)
B.x={}
B.v=new A.az(B.x,[],A.cf("az<a,+floats,harmonics(w,w)>"))
B.y=A.F("fu")
B.z=A.F("dW")
B.A=A.F("w")
B.B=A.F("cr")
B.C=A.F("e2")
B.D=A.F("e3")
B.E=A.F("e4")
B.F=A.F("l")
B.G=A.F("ef")
B.H=A.F("cz")
B.I=A.F("eg")
B.J=A.F("eh")})();(function staticFields(){$.c6=null
$.B=A.u([],u.f)
$.cZ=null
$.cO=null
$.cN=null
$.dx=null
$.dv=null
$.dA=null
$.ce=null
$.cl=null
$.cI=null
$.c7=A.u([],A.cf("n<i<l>?>"))})();(function lazyInitializers(){var t=hunkHelpers.lazyFinal
t($,"fw","dD",()=>A.cg("_$dart_dartClosure"))
t($,"fv","cL",()=>A.cg("_$dart_dartClosure_dartJSInterop"))
t($,"fK","dO",()=>A.u([new J.bq()],A.cf("n<aP>")))
t($,"fz","dE",()=>A.N(A.c5({
toString:function(){return"$receiver$"}})))
t($,"fA","dF",()=>A.N(A.c5({$method$:null,
toString:function(){return"$receiver$"}})))
t($,"fB","dG",()=>A.N(A.c5(null)))
t($,"fC","dH",()=>A.N(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(s){return s.message}}()))
t($,"fF","dK",()=>A.N(A.c5(void 0)))
t($,"fG","dL",()=>A.N(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(s){return s.message}}()))
t($,"fE","dJ",()=>A.N(A.d2(null)))
t($,"fD","dI",()=>A.N(function(){try{null.$method$}catch(s){return s.message}}()))
t($,"fI","dN",()=>A.N(A.d2(void 0)))
t($,"fH","dM",()=>A.N(function(){try{(void 0).$method$}catch(s){return s.message}}()))
t($,"fJ","bQ",()=>A.dy(B.F))})();(function nativeSupport(){!function(){var t=function(a){var n={}
n[a]=1
return Object.keys(hunkHelpers.convertToFastObject(n))[0]}
v.getIsolateTag=function(a){return t("___dart_"+a+v.isolateTag)}
var s="___dart_isolate_tags_"
var r=Object[s]||(Object[s]=Object.create(null))
var q="_ZxYxX"
for(var p=0;;p++){var o=t(q+"_"+p+"_")
if(!(o in r)){r[o]=1
v.isolateTag=o
break}}v.dispatchPropertyName=v.getIsolateTag("dispatch_record")}()
hunkHelpers.setOrUpdateInterceptorsByTag({SharedArrayBuffer:A.T,ArrayBuffer:A.am,ArrayBufferView:A.aK,DataView:A.bv,Float32Array:A.U,Float64Array:A.bw,Int16Array:A.bx,Int32Array:A.by,Int8Array:A.bz,Uint16Array:A.bA,Uint32Array:A.aL,Uint8ClampedArray:A.aM,CanvasPixelArray:A.aM,Uint8Array:A.bB})
hunkHelpers.setOrUpdateLeafTags({SharedArrayBuffer:true,ArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.r.$nativeSuperclassTag="ArrayBufferView"
A.b1.$nativeSuperclassTag="ArrayBufferView"
A.b2.$nativeSuperclassTag="ArrayBufferView"
A.V.$nativeSuperclassTag="ArrayBufferView"
A.b3.$nativeSuperclassTag="ArrayBufferView"
A.b4.$nativeSuperclassTag="ArrayBufferView"
A.aJ.$nativeSuperclassTag="ArrayBufferView"})()
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$0=function(){return this()}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
Function.prototype.$4=function(a,b,c,d){return this(a,b,c,d)}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var t=document.scripts
function onLoad(b){for(var r=0;r<t.length;++r){t[r].removeEventListener("load",onLoad,false)}a(b.target)}for(var s=0;s<t.length;++s){t[s].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var t=A.fm
if(typeof dartMainRunner==="function"){dartMainRunner(t,[])}else{t([])}})})()