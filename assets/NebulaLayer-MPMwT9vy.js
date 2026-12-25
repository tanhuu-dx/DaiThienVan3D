import{Dt as e,On as t,U as n,dt as r,g as i,jn as a,mt as o,nr as s}from"./three.core-BJW1tNk1.js";import{c,l,n as u,r as d}from"./chunks-D9KyNNbz.js";import{a as f,c as p}from"./common-lN0xVg9P.js";import{K as m,L as h,V as g}from"./index-D6gIo2Th.js";import{i as _,n as v,t as y}from"./nebulae-Bvjh6H2J.js";var b=`./nebulae/`,x=new s,S=.018;function C(e){return new a({uniforms:{map:{value:null},uKind:{value:1},uColor:{value:new i(e)},uOpacity:{value:1},uAspect:{value:1}},vertexShader:`
${c}
uniform float uAspect;
varying vec2 vUv;
void main() {
vUv = uv;
vec4 mv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
float s = length(modelMatrix[0].xyz);
vec2 k = uAspect >= 1.0 ? vec2(1.0, 1.0 / uAspect) : vec2(uAspect, 1.0);
mv.xy += position.xy * k * s;
gl_Position = projectionMatrix * mv;
${l}
}`,fragmentShader:`
${d}
uniform sampler2D map;
uniform float uKind, uOpacity;
uniform vec3 uColor;
varying vec2 vUv;
void main() {
${u}
vec2 q = vUv * 2.0 - 1.0;
float r = length(q);
vec3 c;
if (uKind < 0.5) {
float e = 1.0 - smoothstep(0.72, 1.0, r);
c = texture2D(map, vUv).rgb * e;
} else {
c = uColor * (exp(-r * r * 9.0) * 1.4 + exp(-r * 3.2) * 0.25) * (1.0 - smoothstep(0.85, 1.0, r));
}
c *= uOpacity;
if (max(c.r, max(c.g, c.b)) < 0.002) discard;
gl_FragColor = vec4(c, 1.0);
}`,transparent:!0,depthWrite:!1,blending:2})}async function w(){if(g())return null;try{let e=await fetch(b+`manifest.json`,{cache:`no-cache`});if(!e.ok)return null;let t=await e.json();return t&&Array.isArray(t.nebulae)?t.nebulae:null}catch{return null}}var T=e=>Math.round(e).toLocaleString(`vi-VN`).replace(/\./g,`\xA0`)+`\xA0ly`,E=class{constructor(t,r,i=`galaxy`){this.host=t,this.onPick=r,this.realm=i,this.unit=i===`galaxy`?1:1e3,this.items=[],this.loader=new p,this.root=new n,this.root.name=`nebula-layer`,(i===`galaxy`?t.group:t.scene).add(this.root);let a=i===`galaxy`?t.sun.position.y:0,s=this.unit;for(let r of y){if(r.photo||!r.outside!=(i===`galaxy`))continue;let{l:c,b:l}=m(r.ra,r.dec),u=`neb-`+r.id,d=new n;d.name=u,d.position.copy(h(c,l,r.dist/1e3)).multiplyScalar(1e3/s),d.position.y+=a;let p=2*r.dist*Math.tan(r.size/2*Math.PI/180)/s,g=_[r.type]&&_[r.type].color||`#ff9fb8`,v=new o(new e(1,1),C(g));v.renderOrder=3,v.frustumCulled=!1,d.add(v),this.root.add(d);let y=Math.max(p*3.2,14/s),b={id:u,node:d,kind:`nebula`,focus:y,radius:()=>y/4};b.fit=(e,t)=>Math.max(p*1.25*Math.max(1,1/e)/(2*Math.tan(t*Math.PI/360)),3/s);let x={id:u,n:r,l:c,b:l,node:d,mesh:v,label:null,size:p,color:g,level:0,photo:null};if(this.items.push(x),i===`galaxy`)x.label=f(r.name.replace(/^Tinh vân /,`TV `),g,()=>this.onPick(u),`star`),d.add(x.label),t.bodies.set(u,b);else{t.addBody(u,d,r.name.replace(/^Tinh vân /,`TV `),g,`small`,{focus:y,labelMax:400,labelMin:p*.3,info:{},d:r.dist/1e3});let e=t.bodies.get(u);e.fit=b.fit,e.info={...this.info(u)},e.label.element.addEventListener(`click`,()=>this.onPick(u))}}this.ready=w().then(e=>{for(let t of e||[]){let e=this.items.find(e=>e.n.id===t.id);e&&(e.photo=t)}for(let e of this.items)!e.photo&&v[e.n.id]&&!g()&&(e.photo={file:v[e.n.id],art:!0});if(this.realm!==`galaxy`)for(let e of this.items)this.host.bodies.get(e.id).info={...this.info(e.id)};return this})}has(e){return this.items.some(t=>t.id===e)}item(e){return this.items.find(t=>t.id===e)}setVisible(e){this.root.visible=!!e}listItems(e){return this.items.map(t=>({id:t.id,name:e?t.n.name:t.n.name+(t.photo?t.photo.art?` (hình mô phỏng)`:``:` (chưa có ảnh)`),color:t.color,meta:T(t.n.dist),sub:!0}))}info(e){let t=this.item(e);if(!t)return null;let{n}=t,r=_[n.type]||{};return{name:n.name,type:(r.vi||`Tinh vân`)+(this.realm===`galaxy`?` · trong mô hình Ngân Hà`:` · trong Mây Magellan Lớn`),color:t.color,lead:n.adult,kidHello:n.kid,kidFacts:[n.wow,`Ánh sáng từ đây đi khoảng ${T(n.dist).replace(`\xA0ly`,``)} năm mới tới mắt bé.`].filter(Boolean),stats:[[`Khoảng cách`,n.distTxt],[`Bề ngang`,n.across],[`Tọa độ thiên hà`,`l = ${t.l.toFixed(1).replace(`.`,`,`)}°, b = ${t.b.toFixed(1).replace(`.`,`,`)}°`],[`Chòm sao`,n.con],[`Hình trong mô hình`,t.photo&&t.photo.art?`hình MÔ PHỎNG theo dáng và màu vạch phổ thật, không phải ảnh chụp; vị trí và khoảng cách đúng, cỡ gần đúng`:t.photo?`ảnh thật (${t.photo.credit}); vị trí và khoảng cách đúng, cỡ và hướng xoay tấm ảnh gần đúng; ở xa được phóng to thành dấu cho dễ thấy`:`đốm sáng đánh dấu vị trí (chưa tải ảnh thật — scripts/prepare-nebulae.py)`]]}}viewDir(e){let t=this.item(e);if(!t)return null;let n=t.node.getWorldPosition(new s);return this.host.sun.getWorldPosition(new s).sub(n).normalize().add(new s(0,.25,0)).normalize()}want(e,n){if(!e.photo||e.level>=n||e.loading>=n)return;e.loading=n;let r=this.loader.load(b+(n===1&&e.photo.thumb||e.photo.file),t=>{let r=e.mesh.material.uniforms;if(e.level>=n)return t.dispose();r.map.value&&r.map.value.dispose(),r.map.value=t,r.uKind.value=0,r.uAspect.value=t.image&&t.image.height?t.image.width/t.image.height:1,e.level=n},void 0,()=>e.loading=e.level);r.colorSpace=t}update(e,t=!0){if(this.root.visible)for(let n of this.items){let i=e.position.distanceTo(n.node.getWorldPosition(x)),a=Math.max(n.size,i*S);n.node.scale.setScalar(a),i*this.unit<6e4&&this.want(n,1),i<n.size*12&&this.want(n,2);let o=this.realm===`galaxy`?[3e4,7e4]:[60,300];n.mesh.material.uniforms.uOpacity.value=1-r.smoothstep(i,o[0],o[1]),n.label&&(n.label.position.set(0,.55,0),n.label.visible=t&&i<26e3&&i>n.size*.4)}}};export{E as NebulaLayer};