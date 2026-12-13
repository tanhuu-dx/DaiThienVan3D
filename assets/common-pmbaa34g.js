import{H as e,On as t,Un as n,V as r,Z as i,_t as a,f as o,gn as s,o as c,s as l,y as u,yn as d}from"./three.core-BUPaVTbj.js";import{a as f,c as p,i as m,l as h,r as g,t as _}from"./CSS2DRenderer-BUfqY7Wx.js";import{a as v}from"./astro-tzMwDune.js";import{a as y}from"./bodies-ALuQo7mh.js";import{n as b}from"./stars-BdA6GiCd.js";import{i as x,r as S}from"./names-lAyoI1wP.js";function C({sizeScale:e=1,attenuate:t=!0,maxSize:n=48,twinkle:r=.15,opacity:i=1,blending:a=2,soft:o=1,fadeBig:s=0}={}){return new d({uniforms:{uScale:{value:e},uPx:{value:Math.min(window.devicePixelRatio,2)},uTime:{value:0},uTwinkle:{value:r},uOpacity:{value:i},uMax:{value:n},uSoft:{value:o},uFadeBig:{value:s}},transparent:!0,depthWrite:!1,blending:a,vertexShader:p+`
      attribute float aSize; attribute float aSeed;
      uniform float uScale; uniform float uPx; uniform float uTime; uniform float uTwinkle; uniform float uMax; uniform float uFadeBig;
      varying vec3 vColor; varying float vFade;
      void main(){
        vColor = color;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        float tw = 1.0 + uTwinkle * sin(uTime * (1.5 + aSeed * 3.0) + aSeed * 60.0);
        float s = aSize * uScale * uPx ${t?`* (300.0 / max(-mv.z, 1e-3))`:``};
        vFade = clamp(s / 1.2, 0.0, 1.0) * tw;      // điểm nhỏ hơn 1px thì mờ dần thay vì nhấp nháy
        vFade *= 1.0 - uFadeBig * smoothstep(uMax * 0.3, uMax, s); // quầng mờ tan đi khi camera bay xuyên qua
        gl_PointSize = clamp(s, 1.2, uMax);
        gl_Position = projectionMatrix * mv;
      `+h+`}`,fragmentShader:m+`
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
      `+g+`}`,vertexColors:!0})}function w(){return new d({uniforms:{uPx:{value:Math.min(window.devicePixelRatio,2)},uScale:{value:1}},transparent:!0,depthWrite:!1,blending:1,vertexShader:p+`
      attribute float aSize; uniform float uPx; uniform float uScale;
      varying float vA; varying vec3 vColor;
      void main(){
        vColor = color;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        float s = aSize * uScale * uPx * (300.0 / max(-mv.z, 1e-3));
        vA = smoothstep(1.0, 6.0, s) * (1.0 - smoothstep(180.0, 400.0, s));
        gl_PointSize = clamp(s, 1.0, 400.0);
        gl_Position = projectionMatrix * mv;
      `+h+`}`,fragmentShader:m+`
      varying float vA; varying vec3 vColor;
      void main(){
        vec2 d = gl_PointCoord - 0.5;
        float r2 = dot(d, d) * 4.0;
        if (r2 > 1.0) discard;
        float a = exp(-r2 * 3.0) * 0.16 * vA;
        gl_FragColor = vec4(vColor, a);
      `+g+`}`,vertexColors:!0})}function T(e,t=1){return new d({uniforms:{uDays:{value:0},uS:{value:0},uPx:{value:Math.min(window.devicePixelRatio,2)},uSize:{value:t},uColor:{value:new o(e)},uOpacity:{value:1}},transparent:!0,depthWrite:!1,blending:2,vertexShader:p+v+`
      attribute vec4 aEl; attribute vec4 aEl2;
      uniform float uDays; uniform float uS; uniform float uPx; uniform float uSize;
      varying float vB;
      void main(){
        float a = aEl.x, e = aEl.y, inc = aEl.z, O = aEl.w, w = aEl2.x;
        float n = 0.01720209895 / pow(a, 1.5);                // rad/ngày (định luật Kepler 3)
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
      `+h+`}`,fragmentShader:m+`
      uniform vec3 uColor; uniform float uOpacity;
      varying float vB;
      void main(){
        vec2 d = gl_PointCoord - 0.5;
        float r2 = dot(d, d) * 4.0;
        if (r2 > 1.0) discard;
        float a = exp(-r2 * 3.5) * vB * uOpacity;
        gl_FragColor = vec4(uColor * a, a);
      `+g+`}`})}function E(e){return new d({uniforms:{uColor:{value:new o(e)},uPhase:{value:0},uOpacity:{value:1}},transparent:!0,depthWrite:!1,blending:2,vertexShader:p+`
      attribute float aPhase; varying float vPhase;
      void main(){ vPhase = aPhase; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);`+h+`}`,fragmentShader:m+`
      uniform vec3 uColor; uniform float uPhase; uniform float uOpacity; varying float vPhase;
      void main(){
        float behind = fract(uPhase - vPhase);
        float trail = pow(1.0 - behind, 5.0);
        float a = (0.16 + 0.84 * trail) * uOpacity;
        gl_FragColor = vec4(uColor * a, a);
      `+g+`}`})}function D(){return new d({uniforms:{uPx:{value:Math.min(window.devicePixelRatio,2)},uTime:{value:0},uHi:{value:-1}},vertexColors:!0,transparent:!0,depthWrite:!1,blending:2,vertexShader:p+`
      attribute float aSize; attribute float aIndex;
      uniform float uPx; uniform float uHi;
      varying vec3 vColor; varying float vHi;
      void main(){
        vColor = color;
        vHi = abs(aIndex - uHi) < 0.5 ? 1.0 : 0.0;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        float s = aSize * uPx * mix(1.0, 1.35, vHi) * clamp(40.0 / max(-mv.z, 0.5), 0.55, 3.0);
        gl_PointSize = clamp(s, 10.0, 220.0);
        gl_Position = projectionMatrix * mv;
      `+h+`}`,fragmentShader:m+`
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
        vec3 col = vColor * (glow + halo + spikes) + vec3(1.0) * core + vec3(0.6, 0.85, 1.0) * ring;
        float a = clamp(core + glow + halo + spikes + ring, 0.0, 1.0);
        gl_FragColor = vec4(col, a);
      `+g+`}`})}function O(){return new d({uniforms:{uTime:{value:0},uIn:{value:1},uOut:{value:4}},transparent:!0,depthWrite:!1,side:2,blending:2,vertexShader:p+`
      varying vec3 vLocal; varying vec3 vPw; varying vec3 vTanW;
      void main(){
        vLocal = position;
        vTanW = normalize(mat3(modelMatrix) * normalize(vec3(-position.y, position.x, 0.0)));
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vPw = wp.xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      `+h+`}`,fragmentShader:m+f+`
      uniform float uTime; uniform float uIn; uniform float uOut;
      varying vec3 vLocal; varying vec3 vPw; varying vec3 vTanW;
      void main(){
        float r = length(vLocal.xy);
        float u = (r - uIn) / (uOut - uIn);
        if (u < 0.0 || u > 1.0) discard;
        float ang = atan(vLocal.y, vLocal.x);
        float omega = 1.6 / pow(r / uIn, 1.5);
        float swirl = ang + uTime * omega;
        float n = fbm(vec3(cos(swirl) * r * 0.9, sin(swirl) * r * 0.9, r * 0.6));
        float bands = 0.5 + 0.5 * sin(r * 6.0 - uTime * 0.6 + n * 3.0);
        float dens = pow(1.0 - u, 1.6) * smoothstep(0.0, 0.06, u) * (0.55 + 0.6 * n + 0.25 * bands);
        // Doppler: so sánh vận tốc quỹ đạo (tiếp tuyến) với hướng nhìn
        vec3 tangW = normalize(vTanW);
        vec3 V = normalize(cameraPosition - vPw);
        float beta = dot(tangW, V) * 0.5 / sqrt(r / uIn);
        float boost = pow(1.0 + beta, 3.0);
        float temp = 1.0 - u;
        vec3 col = mix(vec3(1.0, 0.35, 0.08), vec3(1.0, 0.85, 0.6), temp);
        col = mix(col, vec3(0.75, 0.85, 1.0), clamp(beta * 1.5, 0.0, 1.0) * temp);
        gl_FragColor = vec4(col * dens * boost * 1.15, 1.0);
      `+g+`}`})}function k(){return new d({uniforms:{uTime:{value:0}},transparent:!0,depthWrite:!1,blending:2,vertexShader:p+`
      varying vec2 vUv;
      void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);`+h+`}`,fragmentShader:m+`
      uniform float uTime; varying vec2 vUv;
      void main(){
        vec2 q = (vUv - 0.5) * 2.0;
        float r = length(q);           // chân trời sự kiện r = 0.2; vòng photon r ≈ 0.26
        float ring = exp(-pow((r - 0.26) / 0.012, 2.0)) * 2.2;
        float lens = exp(-pow((r - 0.3) / 0.06, 2.0)) * 0.35;
        // Ảnh thấu kính của phía sau đĩa bồi tụ bị bẻ cong vòng qua đỉnh và đáy hố đen
        float ang = atan(q.y, q.x);
        float arc = exp(-pow((r - 0.34) / 0.045, 2.0)) * pow(abs(sin(ang)), 1.5);
        float streak = 0.6 + 0.4 * sin(ang * 14.0 + uTime * 1.3) * sin(ang * 5.0 - uTime * 0.7);
        lens += arc * streak * 1.1;
        float halo = smoothstep(1.0, 0.25, r) * 0.12;
        float shadow = smoothstep(0.2, 0.235, r);
        vec3 col = vec3(1.0, 0.75, 0.45) * (ring + lens) + vec3(0.9, 0.55, 0.3) * halo;
        gl_FragColor = vec4(col * shadow, 1.0);
      `+g+`}`})}var A=class{constructor(e,n){this.manager=new i,this.manager.onProgress=(e,t,r)=>n&&n(t/r),this.loaded=!1,this.waiters=[],this.manager.onLoad=()=>{this.loaded=!0,this.waiters.forEach(e=>e())},this.loader=new t(this.manager),this.cubeLoader=new u(this.manager),this.lazyLoader=new t,this.maxAniso=e.capabilities.getMaxAnisotropy(),this.cache=new Map}tex(e,{srgb:t=!0,lazy:n=!1}={}){if(this.cache.has(e))return this.cache.get(e);let r=(n?this.lazyLoader:this.loader).load(y(e));return r.colorSpace=t?s:``,r.anisotropy=Math.min(8,this.maxAniso),this.cache.set(e,r),r}sky(){if(!this._sky){let e=[`px`,`nx`,`py`,`ny`,`pz`,`nz`].map(e=>y(`sky_${e}.webp`));this._sky=this.cubeLoader.load(e),this._sky.colorSpace=s}return this._sky}ready(){return new Promise(e=>this.loaded?e():this.waiters.push(e))}};function j(e,t,n,r=``,i=void 0){let a=document.createElement(`button`);a.className=`lbl ${r}`,a.type=`button`,a.style.setProperty(`--c`,t),a.innerHTML=`<i></i><span>${S(e,i??x(e))}</span>`,a.addEventListener(`pointerdown`,e=>e.stopPropagation()),a.addEventListener(`click`,e=>{e.stopPropagation(),n&&n()});let o=new _(a);return o.center.set(0,.5),o}function M(e){let t=e.element.querySelector(`.vi, .nm-one`)||e.element.querySelector(`span`);return t?t.textContent:``}function N(e,t,n=void 0){e.userData._txt!==t&&(e.userData._txt=t,e.element.querySelector(`span`).innerHTML=S(t,n??x(t)))}function P(e=9e3,t=1e8){let n=new Float32Array(e*3),r=new Float32Array(e*3),i=new Float32Array(e),o=new Float32Array(e);for(let a=0;a<e;a++){let e=Math.random()*2-1,s=Math.random()*Math.PI*2,c=Math.sqrt(1-e*e);n.set([c*Math.cos(s)*t,e*t,c*Math.sin(s)*t],a*3);let l=2800+Math.random()**1.8*22e3,[u,d,f]=b(l),p=Math.random()**7,m=.35+p*2.2;r.set([u*m,d*m,f*m],a*3),i[a]=1.4+p*4.5,o[a]=Math.random()}let s=new l;s.setAttribute(`position`,new c(n,3)),s.setAttribute(`color`,new c(r,3)),s.setAttribute(`aSize`,new c(i,1)),s.setAttribute(`aSeed`,new c(o,1));let u=C({attenuate:!1,maxSize:8,twinkle:.22}),d=new a(s,u);return d.frustumCulled=!1,d.renderOrder=-10,d}function F(t,i,a=.25,o=256){let s=[];for(let e=0;e<=o;e++){let r=e/o*Math.PI*2;s.push(new n(Math.cos(r)*t,0,Math.sin(r)*t))}let c=new l().setFromPoints(s);return new r(c,new e({color:i,transparent:!0,opacity:a,depthWrite:!1}))}export{F as a,T as c,E as d,k as f,j as i,w as l,P as n,N as o,C as p,M as r,O as s,A as t,D as u};