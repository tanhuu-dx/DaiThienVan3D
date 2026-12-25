import{D as e,Lt as t,Pn as n,U as r,dt as i,h as a,it as o,jn as s,mt as c,nr as l,rr as u,tr as d,xn as f,zn as p}from"./three.core-BJW1tNk1.js";import{a as m,c as h,l as g,n as _,r as v}from"./chunks-D9KyNNbz.js";import{g as y}from"./common-lN0xVg9P.js";import{c as b}from"./index-D6gIo2Th.js";import{t as x}from"./FlowStreaks-D1IJLrfd.js";var S={lon0:68,lon1:180,lat0:-16,lat1:56,step:4},C=`dtv-wx-grid-v3`,w=108e5,T=140;function E(e=S){let t=Math.round((e.lon1-e.lon0)/e.step)+1,n=Math.round((e.lat1-e.lat0)/e.step)+1,r=[];for(let i=0;i<n;i++)for(let n=0;n<t;n++)r.push([e.lat0+i*e.step,e.lon0+n*e.step]);return{nx:t,ny:n,pts:r}}var D=e=>new Promise(t=>setTimeout(t,e)),O=class extends Error{};async function k({force:e=!1,onWait:t=null}={}){try{[`dtv-wx-grid-v1`,`dtv-wx-grid-v2`].forEach(e=>localStorage.removeItem(e))}catch{}if(!e)try{let e=JSON.parse(localStorage.getItem(C)||`null`);if(e&&Date.now()-e.at<w)return M(e)}catch{}let{nx:n,ny:r,pts:i}=E(),a=[];for(let e=0;e<i.length;e+=T){let n=i.slice(e,e+T),r=`https://api.open-meteo.com/v1/forecast?`+new URLSearchParams({latitude:n.map(e=>e[0]).join(`,`),longitude:n.map(e=>e[1]).join(`,`),hourly:`temperature_2m,wind_speed_10m,wind_direction_10m,pressure_msl,precipitation`,forecast_days:`3`,timeformat:`unixtime`,timezone:`GMT`,wind_speed_unit:`kmh`}),o=null;for(let e=0;e<3;e++){try{o=await fetch(r)}catch{throw new O(`không kết nối được máy chủ Open-Meteo (mạng, tường lửa hoặc phần mềm diệt virus chặn api.open-meteo.com)`)}if(o.status===429&&e<2)t&&t(),await D(61e3);else break}if(!o.ok){let e=``;try{e=(await o.json()).reason||``}catch{}throw new O(`máy chủ Open-Meteo trả lỗi ${o.status}${e?`: `+e:``}`)}let s=await o.json();a.push(...Array.isArray(s)?s:[s])}let o=a[0].hourly.time.map(e=>e*1e3),s=o.length,c=n*r,l=new Float32Array(s*c),u=new Float32Array(s*c),d=new Float32Array(s*c),f=new Float32Array(s*c),p=new Float32Array(s*c);a.forEach((e,t)=>{let n=e.hourly;for(let e=0;e<s;e++){let r=e*c+t,i=n.wind_speed_10m[e]??0,a=(n.wind_direction_10m[e]??0)*Math.PI/180;u[r]=-i*Math.sin(a),d[r]=-i*Math.cos(a),l[r]=n.temperature_2m[e]??0,f[r]=n.pressure_msl[e]??1013,p[r]=n.precipitation[e]??0}});let m={nx:n,ny:r,t:o,T:l,U:u,V:d,P:f,R:p,at:Date.now()};try{localStorage.setItem(C,JSON.stringify(j(m)))}catch{}return m}var A=(e,t)=>Array.from(e,e=>Math.round(e*t)/t);function j(e){return{at:e.at,nx:e.nx,ny:e.ny,t:e.t,T:A(e.T,10),U:A(e.U,10),V:A(e.V,10),P:A(e.P,10),R:A(e.R,10)}}function M(e){return{at:e.at,nx:e.nx,ny:e.ny,t:e.t,T:Float32Array.from(e.T),U:Float32Array.from(e.U),V:Float32Array.from(e.V),P:Float32Array.from(e.P),R:Float32Array.from(e.R)}}var N=[{id:`himawari`,name:`Himawari`,layer:`Himawari_AHI_Band13_Clean_Infrared`,box:[70,-70,180,70],w:1100,h:1400},{id:`goesw`,name:`GOES-West`,layer:`GOES-West_ABI_Band13_Clean_Infrared`,box:[-180,-70,-105,70],w:750,h:1400},{id:`goese`,name:`GOES-East`,layer:`GOES-East_ABI_Band13_Clean_Infrared`,box:[-105,-70,-10,70],w:950,h:1400}];function P(e=40,t=Date.now()){let n=new Date(t-e*6e4);return n.setUTCSeconds(0,0),n.setUTCMinutes(Math.floor(n.getUTCMinutes()/10)*10),n}function F(e,t){let n=t.toISOString().slice(0,19)+`Z`;return`https://gibs.earthdata.nasa.gov/wms/epsg4326/best/wms.cgi?`+new URLSearchParams({SERVICE:`WMS`,REQUEST:`GetMap`,VERSION:`1.1.1`,LAYERS:e.layer,STYLES:``,SRS:`EPSG:4326`,BBOX:e.box.join(`,`),WIDTH:String(e.w),HEIGHT:String(e.h),FORMAT:`image/png`,TRANSPARENT:`TRUE`,TIME:n})}function I(e){let t=[40,60,90,130,200];return new Promise(n=>{let r=i=>{if(i>=t.length)return n(null);let a=P(t[i]),o=new Image;o.crossOrigin=`anonymous`,o.onload=()=>o.naturalWidth>16?n({img:o,time:a}):r(i+1),o.onerror=()=>r(i+1),o.src=F(e,a)};r(0)})}var L=`https://raw.githubusercontent.com/tanhuu-dx/DaiThienVan3D/du-lieu/`,R=36e5,z=e=>new Promise((t,n)=>{let r=new Image;r.crossOrigin=`anonymous`,r.onload=()=>t(r),r.onerror=()=>n(Error(`Không tải được `+e)),r.src=e}),B=e=>({T:new Float32Array(e),U:new Float32Array(e),V:new Float32Array(e),P:new Float32Array(e),R:new Float32Array(e),C:new Float32Array(e)});function V(e,t,n){let r=Math.min(n-1,Math.max(0,e/t)),i=Math.min(n-1,Math.floor(r));return{a:i,b:Math.min(n-1,i+1),w:r-i}}function H(e,t,n){let r=t*n,i=B(r);for(let a=0;a<n;a++)for(let o=0;o<t;o++){let s=(n-1-a)*t+o,c=s*4,l=(s+r)*4,u=a*t+o;i.U[u]=(e[c]-128)*1.8,i.V[u]=(e[c+1]-128)*1.8,i.P[u]=e[c+2]*.6+910,i.T[u]=e[l]*.5-75,i.R[u]=(e[l+1]/255)**2*50,i.C[u]=e[l+2]/255}return i}async function U(e=Date.now()){let t=await fetch(L+`manifest.json`);if(!t.ok)throw Error(`manifest `+t.status);let n=await t.json(),r=(n.n-1)*n.step;if(n.v!==1||n.t0+(r-24)*R<e)throw Error(`số liệu GFS đã cũ`);let i=Array(n.n).fill(null),a=new Map,o=document.createElement(`canvas`);o.width=n.nx,o.height=n.ny*2;let s=o.getContext(`2d`,{willReadFrequently:!0}),c=e=>e*n.pack>=n.n?Promise.resolve():(a.has(e)||a.set(e,z(`${L}${n.run}/${e}.webp`).then(t=>{for(let r=0;r<n.pack&&e*n.pack+r<n.n;r++)s.clearRect(0,0,o.width,o.height),s.drawImage(t,0,r*o.height,o.width,o.height,0,0,o.width,o.height),i[e*n.pack+r]=H(s.getImageData(0,0,o.width,o.height).data,n.nx,n.ny)}).catch(t=>{throw a.delete(e),t})),a.get(e)),l=e=>V(e,n.step,n.n);return{kind:`gfs`,run:n.t0,g:{lon0:-180,lat0:-90,step:1,nx:n.nx,ny:n.ny,wrap:!0},t:Array.from({length:r+1},(e,t)=>n.t0+t*R),ready(e){let{a:t,b:n}=l(e);return!!(i[t]&&i[n])},async load(e){let{a:t,b:r}=l(e),i=Math.floor(t/n.pack),a=Math.floor(r/n.pack);await Promise.all([c(i),a!==i&&c(a)])},ahead(e){c(Math.floor(l(e).b/n.pack)+1).catch(()=>{})},fill(e,t){let{a:n,b:r,w:a}=l(e),o=i[n],s=i[r];for(let e in t){let n=t[e],r=o[e],i=s[e];for(let e=0;e<n.length;e++)n[e]=r[e]+(i[e]-r[e])*a}}}}async function W(e){let t=await k(e),n=t.nx*t.ny;return{kind:`meteo`,run:null,g:{lon0:S.lon0,lat0:S.lat0,step:S.step,nx:t.nx,ny:t.ny,wrap:!1},t:t.t,ready:()=>!0,load:async()=>{},ahead(){},fill(e,r){let{a:i,b:a,w:o}=V(e,1,t.t.length);for(let e of[`T`,`U`,`V`,`P`,`R`])for(let s=0;s<n;s++)r[e][s]=t[e][i*n+s]+(t[e][a*n+s]-t[e][i*n+s])*o}}}function G(e,t,n,r){let i=(r-e.lon0)/e.step,a=(n-e.lat0)/e.step;if(e.wrap&&(i=(i%e.nx+e.nx)%e.nx),i<0||a<0||!e.wrap&&i>e.nx-1||a>e.ny-1)return null;let o=e.wrap?Math.floor(i)%e.nx:Math.min(e.nx-2,Math.floor(i)),s=Math.min(e.ny-2,Math.floor(a)),c=(o+1)%e.nx,l=Math.min(1,i-o),u=a-s,d=e.nx;return(t[s*d+o]*(1-l)+t[s*d+c]*l)*(1-u)+(t[(s+1)*d+o]*(1-l)+t[(s+1)*d+c]*l)*u}function K(e,t){let{nx:n,ny:r,step:i,wrap:a}=e,o=Math.max(2,Math.round(5/i)),s=i<=2,c=[],l=(e,t)=>t*n+(a?(e%n+n)%n:e),u=a?0:o,d=a?n:n-o;for(let n=o;n<r-o;n++){let r=e.lat0+n*i,a=Math.abs(r);if(a>68)continue;let f=a<35;for(let a=u;a<d;a++){let u=t.P[l(a,n)];if(u>(f?1006:972)||!f&&!s)continue;let d=!0,p=0,m=0,h=0,g=0;for(let e=-o;e<=o&&d;e++)for(let r=-o;r<=o;r++){let o=l(a+r,n+e);if(t.P[o]<u){d=!1;break}let c=Math.hypot(r,e);c*i>(s?4:99)||(p=Math.max(p,Math.hypot(t.U[o],t.V[o])),m=Math.max(m,t.R[o]),c>=1.5&&c<=3.5&&(h+=(t.V[o]*r-t.U[o]*e)/c,g++))}if(!d)continue;let _={lat:r,lon:(e.lon0+a*i+540)%360-180,p:u,vmax:p};f?p>=39&&(!s||h/g*Math.sign(r)>18&&m>1&&t.T[l(a,n)]>24)&&c.push({..._,kind:p>=62?`storm`:`low`}):c.push({..._,kind:`cold`})}}c.sort((e,t)=>e.p-t.p);let f=[];for(let e of c)f.some(t=>{let n=Math.abs(t.lon-e.lon);return Math.hypot(t.lat-e.lat,Math.min(n,360-n)*Math.cos(e.lat*Math.PI/180))<8})||f.push(e);let p={1:0,"-1":0};return f.filter(e=>e.kind!==`cold`||++p[Math.sign(e.lat)]<=2)}var q=Math.PI/180,J=`
uniform sampler2D uField; uniform vec4 uGrid; uniform vec2 uSize;
vec4 gridAt(float lon, float lat){
vec2 c = vec2(lon - uGrid.x, lat - uGrid.y) / uGrid.z;
vec2 i = floor(c), f = c - i, f2 = f * f, f3 = f2 * f;
vec2 w0 = (1.0 - f) * (1.0 - f) * (1.0 - f) / 6.0, w1 = (4.0 - 6.0 * f2 + 3.0 * f3) / 6.0, w3 = f3 / 6.0, w2 = 1.0 - w0 - w1 - w3;
vec2 g0 = w0 + w1, g1 = w2 + w3;
vec2 a = (i - 0.5 + w1 / g0) / uSize, b = (i + 1.5 + w3 / g1) / uSize;
return (texture2D(uField, a) * g0.x + texture2D(uField, vec2(b.x, a.y)) * g1.x) * g0.y
+ (texture2D(uField, vec2(a.x, b.y)) * g0.x + texture2D(uField, b) * g1.x) * g1.y;
}
`;function Y(e,t){let n=N.map(()=>({value:null}));return new s({uniforms:{uSun:{value:new l},uStatic:e,uSat0:n[0],uSat1:n[1],uSat2:n[2],uBox0:{value:new u(...N[0].box)},uBox1:{value:new u(...N[1].box)},uBox2:{value:new u(...N[2].box)},uHas:{value:new l(0,0,0)},uOpacity:{value:0},...t,uFc:{value:0},uFuture:{value:0}},transparent:!0,depthWrite:!1,vertexShader:h+`
varying vec2 vUv; varying vec3 vNw; varying vec3 vPw; varying vec3 vN;
void main(){
vUv = uv;
vN = normal;
vNw = normalize(mat3(modelMatrix) * normal);
vec4 pw = modelMatrix * vec4(position, 1.0);
vPw = pw.xyz;
gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
`+g+`}`,fragmentShader:v+m+J+`
uniform float uFc, uFuture; varying vec3 vN;
uniform vec3 uSun; uniform sampler2D uStatic, uSat0, uSat1, uSat2; uniform vec4 uBox0, uBox1, uBox2;
uniform vec3 uHas; uniform float uOpacity;
varying vec2 vUv; varying vec3 vNw; varying vec3 vPw;
float irCloud(vec4 c){
float l = max(max(c.r, c.g), c.b);
return smoothstep(0.42, 0.86, l) * c.a;
}
vec2 sampleSat(sampler2D t, vec4 b, float has, float lon, float lat){
if (has < 0.5 || lon < b.x || lon > b.z || lat < b.y || lat > b.w) return vec2(0.0);
vec2 p = vec2((lon - b.x) / (b.z - b.x), (lat - b.y) / (b.w - b.y));
vec4 c = texture2D(t, p);
float edge = smoothstep(0.0, 0.04, min(min(p.x, 1.0 - p.x), min(p.y, 1.0 - p.y)));
return vec2(irCloud(c), step(0.02, c.a) * edge);
}
void main(){
float lon = vUv.x * 360.0 - 180.0, lat = vUv.y * 180.0 - 90.0;
vec2 s0 = sampleSat(uSat0, uBox0, uHas.x, lon, lat);
vec2 s1 = sampleSat(uSat1, uBox1, uHas.y, lon, lat);
vec2 s2 = sampleSat(uSat2, uBox2, uHas.z, lon, lat);
float w = clamp(s0.y + s1.y + s2.y, 0.0, 1.0) * (1.0 - uFuture * uFc);
float live = (s0.x * s0.y + s1.x * s1.y + s2.x * s2.y) / max(s0.y + s1.y + s2.y, 1e-3);
float old = texture2D(uStatic, vUv).r * 0.55;
if (uFc > 0.5 && w < 0.999) {
float cover = gridAt(lon, lat).a;
float n = snoise(vN * 14.0) * 0.5 + snoise(vN * 37.0 + 5.0) * 0.32 + snoise(vN * 90.0 - 3.0) * 0.18;
old = smoothstep(0.3, 1.0, cover + n * 0.26) * 0.92;
}
float c = mix(old, live, w);
vec3 N = normalize(vNw), L = normalize(uSun - vPw), V = normalize(cameraPosition - vPw);
float ndl = dot(N, L);
float day = smoothstep(-0.12, 0.25, ndl);
vec3 col = vec3(1.0) * (0.06 + 0.94 * max(ndl, 0.0));
float sunset = smoothstep(-0.2, 0.0, ndl) * smoothstep(0.3, 0.02, ndl);
col += vec3(1.0, 0.45, 0.15) * sunset * 0.5;
col = max(col, vec3(0.10, 0.13, 0.20) * (1.0 - day));
float rim = pow(1.0 - max(dot(N, V), 0.0), 3.0);
gl_FragColor = vec4(col, c * uOpacity * (1.0 - rim * 0.5));
`+_+`}`})}function X(e){return new s({uniforms:{...e,uMode:{value:0},uOpacity:{value:0},uSun:{value:new l},uTime:{value:0}},transparent:!0,depthWrite:!1,vertexShader:h+`
varying vec2 vUv; varying vec3 vNw; varying vec3 vPw; varying vec3 vN;
void main(){
vUv = uv;
vN = normal;
vNw = normalize(mat3(modelMatrix) * normal);
vec4 pw = modelMatrix * vec4(position, 1.0);
vPw = pw.xyz;
gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
`+g+`}`,fragmentShader:v+m+J+`
varying vec3 vN; uniform float uMode, uOpacity, uTime; uniform vec3 uSun;
varying vec2 vUv; varying vec3 vNw; varying vec3 vPw;
vec3 tempColor(float x){
vec3 a = vec3(0.45, 0.25, 0.85), b = vec3(0.15, 0.45, 1.0), c = vec3(0.2, 0.85, 0.9), d = vec3(0.35, 0.85, 0.35), e = vec3(1.0, 0.85, 0.25), f = vec3(1.0, 0.45, 0.15), g = vec3(0.85, 0.1, 0.15);
if (x < 0.2) return mix(a, b, x / 0.2);
if (x < 0.4) return mix(b, c, (x - 0.2) / 0.2);
if (x < 0.55) return mix(c, d, (x - 0.4) / 0.15);
if (x < 0.7) return mix(d, e, (x - 0.55) / 0.15);
if (x < 0.85) return mix(e, f, (x - 0.7) / 0.15);
return mix(f, g, (x - 0.85) / 0.15);
}
void main(){
float lon = vUv.x * 360.0 - 180.0, lat = vUv.y * 180.0 - 90.0;
vec4 v = gridAt(lon, lat);
vec2 hi = uGrid.xy + (uSize - 1.0) * uGrid.z;
float edge = uGrid.w > 0.5 ? 1.0 : smoothstep(0.0, 3.0, min(min(lon - uGrid.x, hi.x - lon), min(lat - uGrid.y, hi.y - lat)));
vec3 col; float a;
if (uMode < 0.5) { col = tempColor(v.r); a = 0.48; }
else {
float r = v.g;
vec3 q = vN * 46.0 + uTime * 0.03;
float n = snoise(q) * 0.55 + snoise(q * 2.7 + 3.1) * 0.3 + snoise(q * 6.0 - 1.7) * 0.15;
float rr = r * (0.75 + 0.6 * n);
col = mix(vec3(0.25, 0.75, 1.0), vec3(0.2, 0.35, 1.0), smoothstep(0.25, 0.5, rr));
col = mix(col, vec3(0.75, 0.2, 0.95), smoothstep(0.55, 0.9, rr));
a = smoothstep(0.1, 0.28, rr) * 0.85;
}
float day = 0.55 + 0.45 * smoothstep(-0.1, 0.3, dot(normalize(vNw), normalize(uSun - vPw)));
gl_FragColor = vec4(col * day, a * edge * uOpacity);
`+_+`}`})}var Z=class extends x{constructor(e,t){super({held:null},t,{days:1.5,gain:1/13,r:1.0045,tol:5,density:t===`high`?.4:.5,gale:1}),this.layer=e,this.season=0}at(e,t,n,r){let{src:i,frame:a}=this.layer;if(!i)return!1;let o=G(i.g,a.U,e,t);if(o==null)return!1;let s=G(i.g,a.V,e,t);return r[0]=o/3.6,r[1]=s/3.6,r[2]=Math.hypot(o,s)/90,!0}},Q=class{constructor({earth:e,mobile:t=!1,quality:i=`mid`}){this.earth=e,this.mobile=t,this.group=new r,this.group.visible=!1,e.spin.add(this.group),this.on=!1,this.layers={clouds:!0,wind:!0,field:null},this.hour=0,this.src=null,this.playing=!1,this.status={grid:`idle`,clouds:`idle`,cloudTime:null,sats:[]},this.listeners=[],this.fade=0,this.gridU={uField:{value:null},uGrid:{value:new u(0,0,1,0)},uSize:{value:new d(1,1)}},this.cloudTex=N.map(()=>null),this.clouds=new c(new n(1.0075,160,80),Y(e.clouds.material.uniforms.brcMap,this.gridU)),this.clouds.renderOrder=3,this.group.add(this.clouds),this.field=new c(new n(1.0035,160,100),X(this.gridU)),this.field.renderOrder=2,this.group.add(this.field),this.wind=new Z(this,t?`low`:i),this.group.add(this.wind.group),this.storms=[],this.v=new l}onChange(e){this.listeners.push(e)}emit(){for(let e of this.listeners)e(this)}async start(){this.on=!0,this.group.visible=!0,this.emit();let e=[];!this.src&&this.status.grid!==`loading`&&e.push(this.loadGrid()),this.status.clouds!==`loading`&&(!this.cloudAt||Date.now()-this.cloudAt>6e5)&&e.push(this.loadClouds()),await Promise.all(e)}stop(){this.on=!1,this.playing=!1,this.emit()}async loadGrid(e=!1){this.status.grid=`loading`,this.emit();try{this.status.gridMsg=``;let t;try{t=await U();let e=this.nowHour(t);await t.load(e)}catch(n){console.warn(`[Thời tiết] chưa có dự báo toàn cầu, dùng lưới Open-Meteo quanh châu Á:`,n.message),t=await W({force:e,onWait:()=>{this.status.gridMsg=`wait`,this.emit()}})}this.setSource(t),this.hour=this.nowHour(),this.status.grid=`ok`,this.applyHour()}catch(e){this.status.grid=`offline`,this.status.gridMsg=e instanceof O?e.message:`dữ liệu nhận về không đọc được`,console.warn(`[Thời tiết]`,e)}this.emit()}setSource(n){let r=n.g,i=r.nx*r.ny,a=this.gridU;this.src=n,this.frame=B(i),this.data=new Uint8Array(i*4),a.uField.value?.dispose();let s=new e(this.data,r.nx,r.ny,t);s.magFilter=s.minFilter=o,r.wrap&&(s.wrapS=f),a.uField.value=s,a.uGrid.value.set(r.lon0,r.lat0,r.step,+!!r.wrap),a.uSize.value.set(r.nx,r.ny),this.clouds.material.uniforms.uFc.value=+(n.kind===`gfs`);for(let e of this.wind.sets)e.fresh=!1}async loadClouds(){this.status.clouds=`loading`,this.emit();let e=await Promise.all(N.map(e=>I(e))),t=this.clouds.material.uniforms,n=[0,0,0],r=null;this.status.sats=[],e.forEach((e,i)=>{if(!e)return;let s=new p(e.img);s.colorSpace=``,s.wrapS=s.wrapT=a,s.minFilter=o,s.generateMipmaps=!1,s.needsUpdate=!0,this.cloudTex[i]&&this.cloudTex[i].dispose(),this.cloudTex[i]=s,t[`uSat`+i].value=s,n[i]=1,this.status.sats.push(N[i].name),(!r||e.time>r)&&(r=e.time)}),t.uHas.value.set(...n),this.cloudAt=Date.now(),this.status.cloudTime=r,this.status.clouds=r?`ok`:`offline`,this.emit()}nowHour(e=this.src){return e?i.clamp(Math.round((Date.now()-e.t[0])/36e5),0,e.t.length-1):0}get lastHour(){return this.src?this.src.t.length-1:0}hourTime(){return this.src?this.src.t[0]+this.hour*36e5:null}async setHour(e){if(!this.src)return;let t=this.src,n=this.hour=i.clamp(e,0,this.lastHour);if(!t.ready(n)){this.status.step=`loading`,this.emit();try{await t.load(n),this.status.step=``}catch{this.status.step=`offline`,this.playing=!1,this.emit();return}if(this.src!==t||this.hour!==n)return}this.status.step=``,this.applyHour(),this.emit()}play(e=!this.playing){this.src&&(this.playing=e,this.playT=0,e&&this.hour>=this.lastHour&&this.setHour(this.nowHour()),this.emit())}stepPlay(e){if(this.playT+=e,!(this.playT<1/14||this.status.step===`loading`)){if(this.playT=0,this.hour>=this.lastHour)return this.play(!1);this.src.ahead(this.hour),this.setHour(this.hour+.5)}}applyHour(){let e=this.frame,t=this.data,n=e=>e<0?0:e>255?255:e;this.src.fill(this.hour,e);for(let r=0,i=0;r<e.T.length;r++,i+=4)t[i]=n((e.T[r]+30)/70*255),t[i+1]=n(Math.sqrt(Math.max(0,e.R[r])/16)*255),t[i+2]=n((e.P[r]-910)/153*255),t[i+3]=n(e.C[r]*255);this.gridU.uField.value.needsUpdate=!0,this.clouds.material.uniforms.uFuture.value=i.smoothstep(Math.abs(this.hourTime()-Date.now())/36e5,1.5,4),Number.isInteger(this.hour)&&this.showStorms(K(this.src.g,e))}at(e,t){if(!this.src||!this.src.ready(this.hour))return null;let n=this.frame,r=n=>G(this.src.g,n,e,t),i=r(n.T);if(i==null)return null;let a=r(n.U),o=r(n.V);return{T:i,P:r(n.P),R:r(n.R),speed:Math.hypot(a,o),dirFrom:(Math.atan2(-a,-o)/q+360)%360}}showStorms(e){let t={storm:`Bão`,low:`Áp thấp nhiệt đới`,cold:`Áp thấp ôn đới`};for(;this.storms.length>e.length;){let e=this.storms.pop();this.group.remove(e.obj),e.obj.element.remove()}e.forEach((e,n)=>{let r=this.storms[n];if(!r){let e=document.createElement(`div`);e.innerHTML=`<i class="wx-spin"></i><b></b><small></small>`,r=this.storms[n]={obj:new y(e)},this.group.add(r.obj)}Object.assign(r,e);let i=r.obj.element;i.className=`wx-storm ${e.kind}${e.lat<0?` south`:``}`,i.title=`Ước tính từ lưới mô hình dự báo, gió thật trong bão thường mạnh hơn. Xem bản tin chính thức để biết cấp bão.`,i.children[1].textContent=t[e.kind],i.children[2].textContent=`${Math.round(e.p)} hPa · gió ~${Math.round(e.vmax)} km/h`,b(e.lat,e.lon,1.012,r.obj.position)})}update(e,t,n,r=null){this.field.material.uniforms.uTime.value+=e;let a=this.on&&n?1:0;if(this.fade+=(a-this.fade)*Math.min(1,e*3),this.fade<.01&&!a){if(this.group.visible){this.group.visible=!1;for(let e of this.storms)e.obj.visible=!1}return}this.group.visible=!0;let o=this.earth.surface.material.uniforms.uSun.value,s=this.clouds.material.uniforms;s.uSun.value.copy(o);let c=i.smoothstep(t-1,50/6371,400/6371);this.lowK=c,s.uOpacity.value=this.layers.clouds?this.fade*c:0,this.clouds.visible=this.layers.clouds&&c>.001;let l=this.field.material.uniforms;l.uSun.value.copy(o),l.uMode.value=+(this.layers.field===`rain`),l.uOpacity.value=this.src&&this.layers.field?this.fade*c:0,this.field.visible=!!(this.src&&this.layers.field)&&c>.001,this.playing&&this.src&&this.stepPlay(e);let u=!!(this.src&&this.layers.wind&&r);if(this.wind.group.visible=u,u){this.wind.season=this.hour;let n=this.fade*(1-i.smoothstep(t,4.5,7))*i.smoothstep(t-1,.006,.02)*i.clamp(2.4/t,.4,1);this.wind.flowFrame({position:r},Math.min(e,.05),!0,n*.75,0,!this.playing)}for(let e of this.storms){let n=!r||e.obj.position.dot(this.v.copy(r).sub(e.obj.position))>0;e.obj.visible=this.fade>.5&&t<6&&n}this.on&&this.cloudAt&&Date.now()-this.cloudAt>6e5&&this.status.clouds!==`loading`&&this.loadClouds()}};export{Q as WeatherLayer};