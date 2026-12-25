import{An as e,Dt as t,Lt as n,W as r,ar as i,at as a,g as o,it as s,jn as c,mt as l,nr as u,pt as d,tr as f,u as p,xn as m}from"./three.core-BJW1tNk1.js";var h=2.6,g=1.9,_=(()=>{let e=[],t=7,n=()=>(t=t*16807%2147483647)/2147483647;for(let[t,r]of[[1,1],[2,-1],[-1,2],[3,1],[-2,3],[4,-1],[1,4],[-3,-3],[5,2],[-4,4],[2,-6],[7,1],[-5,-5],[3,8]]){let i=Math.hypot(t,r),a=Math.sqrt(19.62*Math.PI*i/g)*.42;e.push([t,r,.0105/i**1.5,a,n()*6.283])}return e})(),v=e=>Number.isInteger(e)?e+`.0`:e.toFixed(5),y=`
vec2 waveGrad(vec2 q, float t){ vec2 g = vec2(0.0); float a;
${_.map(([e,t,n,r,i])=>`a = ${v(n*2*Math.PI)} * cos(6.2831853 * dot(q, vec2(${v(e)}, ${v(t)})) - ${v(r)} * t + ${v(i)}); g += a * vec2(${v(e)}, ${v(t)});`).join(`
`)}
return g; }
`,b={uT:{value:0},uSun:{value:new u(.28,.9,.34).normalize()},uSunC:{value:new u(2.45,2.4,2.05)},uCaus:{value:null},uCausK:{value:1},uClear:{value:1},uShS:{value:null},uShF:{value:null},uShM:{value:new d},uShOn:{value:0},uSurf:{value:h},uBed:{value:.15},uTile:{value:g},uSub:{value:0},uDeep:{value:new u(1,1,1)},uFlow:{value:new f(0,0)}},x=b.uSunC.value.clone();function S({surf:e=h,bed:t=.15,depth:n=0,clear:r=1,tile:i=1,lamp:a=0}={}){b.uTile.value=g*i,b.uSub.value=a,b.uSurf.value=e,b.uBed.value=t,b.uClear.value=r,b.uCausK.value=Math.exp(-n/32),b.uSunC.value.set(x.x*Math.exp(-n*.042),x.y*Math.exp(-n*.013),x.z*Math.exp(-n*.008)),b.uDeep.value.set(Math.exp(-n*.03),Math.exp(-n*.016),Math.exp(-n*.009))}var C=(e={})=>Object.assign({},b,e),w=`
uniform float uT, uCausK, uClear, uShOn, uSurf, uBed, uTile, uSub; uniform vec3 uSun, uSunC, uDeep; uniform sampler2D uCaus, uShS, uShF; uniform mat4 uShM;
#define SURF uSurf
vec3 seaCol(vec3 d){
float u = d.y;
vec3 c = mix(vec3(0.004, 0.085, 0.205), vec3(0.012, 0.215, 0.390), smoothstep(-0.35, 0.45, u));
c = mix(c, vec3(0.10, 0.56, 0.74), smoothstep(0.25, 1.0, u) * 0.8);
float s = max(dot(d, uSun), 0.0);
return (c * (1.0 + 0.55 * s * s) + vec3(0.10, 0.22, 0.22) * s * s * s * s) * uDeep;
}
vec3 seaFog(vec3 c, vec3 w){
vec3 v = w - cameraPosition; float d = length(v); v /= max(d, 1e-4);
vec3 T = exp(-d * vec3(0.17, 0.05, 0.036) / uClear);
float e = max(d - 0.6, 0.0); float k = 1.0 - exp(-(e * 0.075 + e * e * 0.011) / uClear);
return c * T * (1.0 - k * k * k) + seaCol(v) * k;
}
float caustic(vec3 w){
vec2 q = (w.xz + uSun.xz / uSun.y * (SURF - w.y)) / uTile;
float c = 0.65 * texture2D(uCaus, q, 0.6).r + 0.35 * texture2D(uCaus, q, 2.5).r;
c = c * 1.45 / (1.0 + 0.26 * c);
return mix(1.0, 0.36 + 0.72 * c, uCausK);
}
vec3 subLamp(vec3 w, vec3 N){
if (uSub < 0.01) return vec3(0.0);
vec3 a = w - vec3(1.0, 0.2, 0.0); float d = length(a); a /= d;
float c1 = smoothstep(0.80, 0.975, dot(a, normalize(vec3(0.62, -0.20, -0.76)))), c2 = smoothstep(0.80, 0.97, dot(a, normalize(vec3(0.80, -0.55, 0.25)))), c3 = smoothstep(0.55, 0.95, dot(a, vec3(0.0, -1.0, 0.0)));
return vec3(1.0, 0.94, 0.84) * uSub * (c1 * 1.25 + c2 + 0.5 * c3) * (0.25 + 0.75 * max(dot(N, -a), 0.0)) * 46.0 / (26.0 + d * d * 0.32) * exp(-d * vec3(0.07, 0.03, 0.025));
}
float shTap(sampler2D s, vec2 q, float z){ float d = texture2D(s, q).r; return step(z, d); }
float shadeSun(vec3 w){
if (uShOn < 0.5) return 1.0;
vec4 h = uShM * vec4(w, 1.0); vec2 q = h.xy; float z = h.z - 0.0035;
if (q.x < 0.01 || q.y < 0.01 || q.x > 0.99 || q.y > 0.99) return 1.0;
float a = 0.0, b = 0.0; float r = 1.6 / 1024.0;
for (int i = 0; i < 6; i++){ float an = float(i) * 2.4 + fract(dot(gl_FragCoord.xy, vec2(0.7548, 0.5698))) * 6.28; float rr = r * (0.6 + 0.42 * float(i));
vec2 o = vec2(cos(an), sin(an)) * rr; a += shTap(uShS, q + o, z); b += shTap(uShF, q + o * 1.6, z); }
return (a / 6.0) * (0.25 + 0.75 * b / 6.0);
}
vec3 seaAmb(vec3 N){ return mix(vec3(0.075, 0.09, 0.09), vec3(0.16, 0.36, 0.45), N.y * 0.5 + 0.5) * uDeep; }
`,T=`
vec2 flow(vec2 p, float t){ float a = t * 0.95 - p.x * 0.7 - p.y * 0.25;
return vec2(0.62 * sin(a) + 0.25 * sin(a * 1.83 + p.y * 1.3) + 0.16, 0.22 * sin(a * 0.71 + p.x) + 0.12 * sin(t * 1.9 + p.y * 2.0)); }
`,E=class{constructor(o=512,u=180){this.rt=new i(o,o,{type:r,format:n,depthBuffer:!1,generateMipmaps:!0,minFilter:a,magFilter:s,wrapS:m,wrapT:m}),this.rt.texture.anisotropy=4,this.scene=new e,this.cam=new p;let d=new c({uniforms:{uT:b.uT},side:2,depthTest:!1,depthWrite:!1,blending:5,blendSrc:201,blendDst:201,vertexShader:y+`uniform float uT; varying vec2 vA;
void main(){ vec2 q = position.xy * 1.3 - 0.15; vA = q;
vec2 p = q - waveGrad(q, uT) * 0.25 * 1.75;
gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0); }`,fragmentShader:`varying vec2 vA; void main(){ vec2 a = dFdx(vA), b = dFdy(vA);
float s = abs(a.x * b.y - a.y * b.x) * ${v(o*o)}; gl_FragColor = vec4(vec3(min(s, 5.0)), 1.0); }`}),f=new l(new t(1,1,u,u).translate(.5,.5,0),d);f.frustumCulled=!1,this.scene.add(f),b.uCaus.value=this.rt.texture}draw(e){let t=e.getRenderTarget(),n=e.autoClear,r=e.getClearColor(new o),i=e.getClearAlpha();e.setClearColor(0,0),e.autoClear=!0,e.setRenderTarget(this.rt),e.render(this.scene,this.cam),e.setRenderTarget(t),e.autoClear=n,e.setClearColor(r,i)}dispose(){this.rt.dispose()}};export{h as a,S as c,w as i,T as n,y as o,b as r,C as s,E as t};