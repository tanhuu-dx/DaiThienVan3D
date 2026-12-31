import{A as e,At as t,C as n,Hn as r,Mn as i,Vn as a,c as o,et as s,g as c,ir as l,kn as u,mt as d,rr as f,s as p,tt as m,ut as h,wt as g}from"./three.core-DEqBeNVe.js";import{c as _,l as v,n as y,r as b}from"./chunks-D9KyNNbz.js";import{S as x,a as ee}from"./astro--tPh60Oy.js";import{a as S}from"./bodies-DRhVsKrX.js";import{n as C}from"./stars-BdA6GiCd.js";import{i as w,r as T}from"./names-D8k8kHeu.js";var E=class extends g{constructor(e=document.createElement(`div`)){super(),this.isCSS2DObject=!0,this.element=e,this.element.style.position=`absolute`,this.element.style.userSelect=`none`,this.element.setAttribute(`draggable`,!1),this.center=new f(.5,.5),this.rotation2D=0,this.addEventListener(`removed`,function(){this.traverse(function(e){e.element&&e.element instanceof e.element.ownerDocument.defaultView.Element&&e.element.parentNode!==null&&e.element.remove()})})}copy(e,t){return super.copy(e,t),this.element=e.element.cloneNode(!0),this.center=e.center,this.rotation2D=e.rotation2D,this}},D=new l,O=new d,k=new d,A=new l,j=new l,M=class{constructor(e={}){let t=this,n,r,i,a,o={objects:new WeakMap},s=e.element===void 0?document.createElement(`div`):e.element;s.style.overflow=`hidden`,this.domElement=s,this.sortObjects=!0,this.getSize=function(){return{width:n,height:r}},this.render=function(e,t){e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),O.copy(t.matrixWorldInverse),k.multiplyMatrices(t.projectionMatrix,O),l(e,e,t),this.sortObjects&&f(e)},this.setSize=function(e,t){n=e,r=t,i=n/2,a=r/2,s.style.width=e+`px`,s.style.height=t+`px`};function c(e){e.isCSS2DObject&&(e.element.style.display=`none`);for(let t=0,n=e.children.length;t<n;t++)c(e.children[t])}function l(e,n,r){if(e.visible===!1)c(e);else{if(e.isCSS2DObject){D.setFromMatrixPosition(e.matrixWorld),D.applyMatrix4(k);let c=D.z>=-1&&D.z<=1&&e.layers.test(r.layers)===!0,l=e.element;if(l.style.display=c===!0?``:`none`,c===!0){e.onBeforeRender(t,n,r);let o=100*e.center.x,c=100*e.center.y;l.style.transformOrigin=`${o}% ${c}%`;let u=-e.rotation2D,d=D.x*i+i,f=-D.y*a+a;l.style.transform=`translate(${-o}%, ${-c}%) translate(${d}px, ${f}px) rotate(${u}rad)`,l.parentNode!==s&&s.appendChild(l),e.onAfterRender(t,n,r)}let d={distanceToCameraSquared:u(r,e)};o.objects.set(e,d)}for(let t=0,i=e.children.length;t<i;t++)l(e.children[t],n,r)}}function u(e,t){return A.setFromMatrixPosition(e.matrixWorld),j.setFromMatrixPosition(t.matrixWorld),A.distanceToSquared(j)}function d(e){let t=[];return e.traverseVisible(function(e){e.isCSS2DObject&&t.push(e)}),t}function f(e){let t=d(e).sort(function(e,t){return e.renderOrder===t.renderOrder?o.objects.get(e).distanceToCameraSquared-o.objects.get(t).distanceToCameraSquared:t.renderOrder-e.renderOrder}),n=t.length;for(let e=0,r=t.length;e<r;e++)t[e].element.style.zIndex=n-e}}};function N({sizeScale:e=1,attenuate:t=!0,maxSize:n=48,twinkle:r=.15,opacity:a=1,blending:o=2,soft:s=1,fadeBig:c=0}={}){return new i({uniforms:{uScale:{value:e},uPx:{value:Math.min(window.devicePixelRatio,2)},uTime:{value:0},uTwinkle:{value:r},uOpacity:{value:a},uMax:{value:n},uSoft:{value:s},uFadeBig:{value:c}},transparent:!0,depthWrite:!1,blending:o,vertexShader:_+`
attribute float aSize; attribute float aSeed;
uniform float uScale; uniform float uPx; uniform float uTime; uniform float uTwinkle; uniform float uMax; uniform float uFadeBig;
varying vec3 vColor; varying float vFade;
void main(){
vColor = color;
vec4 mv = modelViewMatrix * vec4(position, 1.0);
float tw = 1.0 + uTwinkle * sin(uTime * (1.5 + aSeed * 3.0) + aSeed * 60.0);
float s = aSize * uScale * uPx ${t?`* (300.0 / max(-mv.z, 1e-3))`:``};
vFade = clamp(s / 1.2, 0.0, 1.0) * tw;
vFade *= 1.0 - uFadeBig * smoothstep(uMax * 0.3, uMax, s);
gl_PointSize = clamp(s, 1.2, uMax);
gl_Position = projectionMatrix * mv;
`+v+`}`,fragmentShader:b+`
uniform float uOpacity; uniform float uSoft;
varying vec3 vColor; varying float vFade;
void main(){
vec2 d = gl_PointCoord - 0.5;
float r2 = dot(d, d) * 4.0;
if (r2 > 1.0) discard;
float core = exp(-r2 * 9.0 / uSoft);
float halo = exp(-r2 * 2.5) * 0.35;
float a = (core + halo) * vFade * uOpacity;
gl_FragColor = vec4(vColor * a, a);
`+y+`}`,vertexColors:!0})}function P(e,t=1){return new i({uniforms:{uDays:{value:0},uS:{value:0},uPx:{value:Math.min(window.devicePixelRatio,2)},uSize:{value:t},uColor:{value:new c(e)},uOpacity:{value:1}},transparent:!0,depthWrite:!1,blending:2,vertexShader:_+ee+`
attribute vec4 aEl; attribute vec4 aEl2;
uniform float uDays; uniform float uS; uniform float uPx; uniform float uSize;
varying float vB;
void main(){
float a = aEl.x, e = aEl.y, inc = aEl.z, O = aEl.w, w = aEl2.x;
float n = 0.01720209895 / pow(a, 1.5);
float M = mod(aEl2.y + n * uDays, 6.28318530718);
float E = M;
for (int k = 0; k < 6; k++) E = E - (E - e * sin(E) - M) / (1.0 - e * cos(E));
float xp = a * (cos(E) - e);
float yp = a * sqrt(1.0 - e * e) * sin(E);
float cw = cos(w), sw = sin(w), cO = cos(O), sO = sin(O), cI = cos(inc), sI = sin(inc);
vec3 ecl = vec3(
(cw*cO - sw*sO*cI) * xp + (-sw*cO - cw*sO*cI) * yp,
(cw*sO + sw*cO*cI) * xp + (-sw*sO + cw*cO*cI) * yp,
(sw*sI) * xp + (cw*sI) * yp);
float r = length(ecl);
vec3 p = vec3(ecl.x, ecl.z, -ecl.y) * (mapDistAU(r, uS) / r);
vec4 mv = modelViewMatrix * vec4(p, 1.0);
float s = aEl2.z * uSize * uPx * (300.0 / max(-mv.z, 1e-3)) * mix(1.0, 40.0, uS);
vB = aEl2.w * clamp(s / 1.2, 0.42, 1.0) * 1.25;
gl_PointSize = clamp(s, 1.0, 5.0);
gl_Position = projectionMatrix * mv;
`+v+`}`,fragmentShader:b+`
uniform vec3 uColor; uniform float uOpacity;
varying float vB;
void main(){
vec2 d = gl_PointCoord - 0.5;
float r2 = dot(d, d) * 4.0;
if (r2 > 1.0) discard;
float a = exp(-r2 * 3.5) * vB * uOpacity;
gl_FragColor = vec4(uColor * a, a);
`+y+`}`})}function F(e){return new i({uniforms:{uColor:{value:new c(e)},uPhase:{value:0},uOpacity:{value:1}},transparent:!0,depthWrite:!1,blending:2,vertexShader:_+`
attribute float aPhase; varying float vPhase;
void main(){ vPhase = aPhase; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);`+v+`}`,fragmentShader:b+`
uniform vec3 uColor; uniform float uPhase; uniform float uOpacity; varying float vPhase;
void main(){
float behind = fract(uPhase - vPhase);
float trail = pow(1.0 - behind, 5.0);
float a = (0.16 + 0.84 * trail) * uOpacity;
gl_FragColor = vec4(uColor * a, a);
`+y+`}`})}function I(){return new i({uniforms:{uPx:{value:Math.min(window.devicePixelRatio,2)},uTime:{value:0},uHi:{value:-1},uHide:{value:0}},vertexColors:!0,transparent:!0,depthWrite:!1,blending:2,vertexShader:_+`
attribute float aSize; attribute float aIndex;
uniform float uPx; uniform float uHi; uniform float uHide;
varying vec3 vColor; varying float vHi;
void main(){
vHi = abs(aIndex - uHi) < 0.5 ? 1.0 : 0.0;
vColor = color * (1.0 - vHi * uHide);
vec4 mv = modelViewMatrix * vec4(position, 1.0);
float s = aSize * uPx * mix(1.0, 1.35, vHi) * clamp(40.0 / max(-mv.z, 0.5), 0.55, 3.0);
gl_PointSize = clamp(s, 10.0, 220.0);
gl_Position = projectionMatrix * mv;
`+v+`}`,fragmentShader:b+`
uniform float uTime;
varying vec3 vColor; varying float vHi;
void main(){
vec2 d = (gl_PointCoord - 0.5) * 2.0;
float r = length(d);
if (r > 1.0) discard;
float core = exp(-r * r * 220.0) * 2.4;
float glow = exp(-r * r * 22.0) * 0.9;
float halo = exp(-r * 4.5) * 0.25;
float spikes = (exp(-abs(d.x) * 90.0) + exp(-abs(d.y) * 90.0)) * pow(max(1.0 - r, 0.0), 2.2) * 0.75;
float ring = vHi * smoothstep(0.03, 0.0, abs(r - 0.82)) * (0.6 + 0.4 * sin(uTime * 3.0));
vec3 col = vColor * (glow + halo + spikes) + min(vColor * 6.0, vec3(1.0)) * core + vec3(0.6, 0.85, 1.0) * ring * step(0.01, max(vColor.r, vColor.b));
float a = clamp(core + glow + halo + spikes + ring, 0.0, 1.0);
gl_FragColor = vec4(col, a);
`+y+`}`})}var L=null,R=[],z=!1,B=0,V=1<<20,H={budget:200},U=e=>L=e,W=navigator.userAgent,te=/^((?!chrome|android).)*safari/i.test(W)&&+(/Version\/(\d+)/.exec(W)||[0,0])[1]<17,G=typeof createImageBitmap==`function`&&!te&&location.protocol!==`file:`,K={premultiplyAlpha:`none`,colorSpaceConversion:`none`},q=async(e,t)=>{let n=await fetch(e);if(!n.ok)throw Error(`HTTP ${n.status} ${e}`);return createImageBitmap(await n.blob(),t)};function J(e){document.hidden?setTimeout(e,30):requestAnimationFrame(e)}function Y(){let e=performance.now(),t=Math.max(H.budget,Math.min(60,(e-B)*.15));for(B=e;R.length&&performance.now()-e<t;){let e=!0;try{e=R[0].step()}catch(e){R[0].fail(e)}e&&R.shift()}z=R.length>0,z&&J(Y)}function ne(e,t,n,r){let{width:i,height:o}=t,s=null,c=0,l=Math.max(1,Math.floor(V/i));R.push({fail:r,step(){if(!s){e.flipY=!1,s=new a(t);for(let t of[`wrapS`,`wrapT`,`magFilter`,`minFilter`,`anisotropy`,`format`,`type`,`generateMipmaps`,`flipY`,`premultiplyAlpha`,`unpackAlignment`,`colorSpace`])s[t]=e[t];return s.needsUpdate=!0,s.source.dataReady=!1,L.initTexture(s),!1}let r=L.getContext(),u=L.state,d=Math.min(l,o-c);return u.bindTexture(r.TEXTURE_2D,L.properties.get(s).__webglTexture),u.pixelStorei(r.UNPACK_ALIGNMENT,4),u.pixelStorei(r.UNPACK_SKIP_ROWS,c),r.texSubImage2D(r.TEXTURE_2D,0,0,c,i,d,r.RGBA,r.UNSIGNED_BYTE,t),u.pixelStorei(r.UNPACK_SKIP_ROWS,0),c+=d,c<o?!1:(s.generateMipmaps&&r.generateMipmap(r.TEXTURE_2D),e.source=s.source,e.source.dataReady=!0,e.version=Math.max(1,e.version),L.initTexture(e),s.dispose(),e.source.data={width:i,height:o},t.close(),n(e),!0)}}),z||(z=!0,B=performance.now(),J(Y))}var X=class{constructor(t=e){this.manager=t,this.plain=new r(t)}load(e,t,n,r,{flip:i=!0}={}){if(!G||!L||e.startsWith(`data:`)){let n=this.plain.load(e,t,void 0,r);return n.flipY=i,n}let o=new a;this.manager.itemStart(e);let s=!1,c=n=>{s||(s=!0,n?(console.warn(`Không nạp được ảnh`,e,n),this.manager.itemError(e),r&&r(n)):t&&t(o),this.manager.itemEnd(e))};return q(e,i?{...K,imageOrientation:`flipY`}:K).then(e=>ne(o,e,()=>c(),e=>c(e))).catch(c),o}};async function Z(e,t,n){let r;G&&!e.startsWith(`data:`)?r=await q(e,K):(r=new Image,r.src=e,await r.decode());let{width:i,height:a}=r,o=document.createElement(`canvas`);o.width=i,o.height=128;let s=o.getContext(`2d`,{willReadFrequently:!0});t(i,a);let c=performance.now(),l=8;for(let e=0;e<a;e+=128){let t=Math.min(128,a-e);if(s.drawImage(r,0,e,i,t,0,0,i,t),n(s.getImageData(0,0,i,t).data,e*i,i*t),performance.now()-c<l)continue;let o=performance.now();await new Promise(J),c=performance.now(),l=Math.max(8,Math.min(150,(c-o)*.4))}r.close&&r.close()}async function re(e){let t;return await Z(e,(e,n)=>t={ids:new Uint8Array(e*n),w:e,h:n},(e,n,r)=>{for(let i=0;i<r;i++)t.ids[n+i]=e[i*4]}),t}var ie=class{constructor(e,t){this.manager=new h,this.manager.onProgress=(e,n,r)=>t&&t(n/r),this.loaded=!1,this.waiters=[],this.manager.onLoad=()=>{this.loaded=!0,this.waiters.forEach(e=>e())},U(e),this.loader=new X(this.manager),this.cubeLoader=new n(this.manager),this.lazyLoader=new X,this.maxAniso=e.capabilities.getMaxAnisotropy(),this.cache=new Map}tex(e,{srgb:t=!0,lazy:n=!1}={}){if(this.cache.has(e))return this.cache.get(e);let r=(n?this.lazyLoader:this.loader).load(S(e));return r.colorSpace=t?u:``,r.anisotropy=Math.min(8,this.maxAniso),this.cache.set(e,r),r}sky(){if(!this._sky){let e=[`px`,`nx`,`py`,`ny`,`pz`,`nz`].map(e=>S(`sky_${e}.webp`));this._sky=this.cubeLoader.load(e),this._sky.colorSpace=u}return this._sky}ready(){return new Promise(e=>this.loaded?e():this.waiters.push(e))}};function ae(e,t,n,r=``,i=void 0){let a=document.createElement(`button`);a.className=`lbl ${r}`,a.type=`button`,a.style.setProperty(`--c`,t),a.innerHTML=`<i></i><span>${T(e,i??w(e))}</span>`,a.addEventListener(`pointerdown`,e=>e.stopPropagation()),a.addEventListener(`click`,e=>{e.stopPropagation(),n&&n()});let o=new E(a);return o.center.set(0,.5),o}function oe(e){let t=e.element.querySelector(`.vi, .nm-one`)||e.element.querySelector(`span`);return t?t.textContent:``}function se(e,t,n=void 0){e.userData._txt!==t&&(e.userData._txt=t,e.element.querySelector(`span`).innerHTML=T(t,n??w(t)))}function Q(e){let t=window.__EMBED&&window.__EMBED[e];if(t){let e=t.slice(t.indexOf(`,`)+1),n=atob(e),r=new Uint8Array(n.length);for(let e=0;e<n.length;e++)r[e]=n.charCodeAt(e);return Promise.resolve(r.buffer)}return fetch(S(e)).then(e=>{if(!e.ok)throw Error(`HTTP ${e.status}`);return e.arrayBuffer()})}var $=null;function ce(e=7.8,n=1e8,r=[]){let i=new o;i.setAttribute(`position`,new p(new Float32Array(3),3));let a=new t(i,N({attenuate:!1,maxSize:11,twinkle:0}));return a.frustumCulled=!1,a.renderOrder=-10,a.visible=!1,$||($=Q(`bgstars.bin`)),$.then(t=>{let s=new DataView(t),c=t.byteLength/6,u=0;for(;u<c&&s.getUint8(u*6+4)/25-1.6<=e;)u++;let d=new Float32Array(u*3),f=new Float32Array(u*3),m=new Float32Array(u),h=new l;for(let e=0;e<u;e++){let t=s.getUint16(e*6,!0)/65536*Math.PI*2,i=(s.getUint16(e*6+2,!0)/65535-.5)*Math.PI,a=s.getUint8(e*6+4)/25-1.6,o=s.getUint8(e*6+5)/100-.4;x({x:Math.cos(i)*Math.cos(t),y:Math.cos(i)*Math.sin(t),z:Math.sin(i)},h),a<6&&r.some(e=>e.dot(h)>.999975)&&h.set(0,0,0);let c=h.lengthSq()===0;h.multiplyScalar(n).toArray(d,e*3);let[l,u,p]=C(4600*(1/(.92*o+1.7)+1/(.92*o+.62))),g=10**(-.2*a),_=Math.min(3.2,.16+1.9*g);f.set(c?[0,0,0]:[l*_,u*_,p*_],e*3),m[e]=c?0:1.5+5.5*Math.min(1.5,g)}let g=new o;g.setAttribute(`position`,new p(d,3)),g.setAttribute(`color`,new p(f,3)),g.setAttribute(`aSize`,new p(m,1)),g.setAttribute(`aSeed`,new p(new Float32Array(u),1)),i.dispose(),a.geometry=g,a.visible=!0}).catch(()=>{}),a}function le(e,t,n=.25,r=256){let i=[];for(let t=0;t<=r;t++){let n=t/r*Math.PI*2;i.push(new l(Math.cos(n)*e,0,Math.sin(n)*e))}let a=new o().setFromPoints(i);return new s(a,new m({color:t,transparent:!0,opacity:n,depthWrite:!1}))}export{M as _,ae as a,X as c,H as d,P as f,E as g,N as h,Q as i,Z as l,F as m,ce as n,le as o,I as p,oe as r,se as s,ie as t,re as u};