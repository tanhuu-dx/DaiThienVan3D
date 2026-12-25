import{g as e,jn as t,nr as n,rr as r}from"./three.core-BJW1tNk1.js";import{c as i,l as a,n as o,r as s}from"./chunks-D9KyNNbz.js";function c({map:r,night:c=null,atmo:l=null,gas:u=!1,tint:d=[1,1,1]}){return new t({uniforms:{map:{value:r},nightMap:{value:c},uHasNight:{value:+!!c},uL1:{value:new n},uC1:{value:new e(1,.97,.92)},uLit1:{value:1},uL2:{value:new n},uC2:{value:new e(1,.4,.2)},uLit2:{value:0},uAtmo:{value:new e(...l||[0,0,0])},uAtmoK:{value:+!!l},uGas:{value:+!!u},uTint:{value:new e(...d)},uCenter:{value:new n},uAmb:{value:.035},uRimC:{value:new e(...d)}},vertexShader:i+`
varying vec2 vUv; varying vec3 vNw; varying vec3 vPw;
void main(){
vUv = uv;
vNw = normalize(mat3(modelMatrix) * normal);
vec4 wp = modelMatrix * vec4(position, 1.0);
vPw = wp.xyz;
gl_Position = projectionMatrix * viewMatrix * wp;
`+a+`}`,fragmentShader:s+`
uniform sampler2D map; uniform sampler2D nightMap; uniform float uHasNight;
uniform vec3 uL1; uniform vec3 uC1; uniform float uLit1;
uniform vec3 uL2; uniform vec3 uC2; uniform float uLit2;
uniform vec3 uAtmo; uniform float uAtmoK; uniform float uGas; uniform vec3 uTint;
uniform float uAmb; uniform vec3 uRimC;
varying vec2 vUv; varying vec3 vNw; varying vec3 vPw;
float lambert(vec3 N, vec3 L){
float ndl = dot(N, L);
return mix(max(ndl, 0.0), clamp((ndl + 0.12) / 1.12, 0.0, 1.0), uGas);
}
void main(){
vec3 N = normalize(vNw);
vec3 V = normalize(cameraPosition - vPw);
vec3 L1 = normalize(uL1 - vPw), L2 = normalize(uL2 - vPw);
vec3 albedo = texture2D(map, vUv).rgb * uTint;
float d1 = lambert(N, L1) * uLit1, d2 = lambert(N, L2) * uLit2;
vec3 light = uC1 * d1 + uC2 * d2;
float rimV = pow(1.0 - max(dot(N, V), 0.0), 2.2);
vec3 col = albedo * light * 1.05 + albedo * (0.012 + uAmb * (0.55 + 0.45 * max(dot(N, V), 0.0)))
+ uRimC * rimV * uAmb * 0.9;
if (uGas > 0.5) col *= 0.62 * mix(0.45, 1.0, pow(max(dot(N, V), 0.0), 0.55));
if (uHasNight > 0.5){
vec3 city = texture2D(nightMap, vUv).rgb;
float dark = 1.0 - smoothstep(0.0, 0.25, d1 + d2);
col += city * vec3(1.0, 0.82, 0.55) * dark * 1.6;
}
float rim = pow(1.0 - max(dot(N, V), 0.0), 3.0);
float sunSide = clamp(dot(N, L1) * 0.6 + 0.4, 0.0, 1.0) * uLit1 + clamp(dot(N, L2) * 0.6 + 0.4, 0.0, 1.0) * uLit2;
col += uAtmo * rim * sunSide * uAtmoK * 1.4;
gl_FragColor = vec4(col, 1.0);
`+o+`}`})}function l(n){return new t({uniforms:{uColor:{value:new e(n)},uCount:{value:1},uOpacity:{value:1}},transparent:!0,depthWrite:!1,blending:2,vertexShader:i+`
attribute float aIdx; uniform float uCount; varying float vA;
void main(){
vA = mix(0.12, 1.0, clamp(aIdx / max(uCount - 1.0, 1.0), 0.0, 1.0));
gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
`+a+`}`,fragmentShader:s+`
uniform vec3 uColor; uniform float uOpacity; varying float vA;
void main(){
float a = pow(vA, 1.4) * uOpacity;
gl_FragColor = vec4(uColor * a * 1.3, a);
`+o+`}`})}function u(){return new t({uniforms:{uBodies:{value:Array.from({length:12},()=>new r)},uEps:{value:new Float32Array(12)},uN:{value:0},uCenter:{value:new n},uSize:{value:10},uDepth:{value:1},uStep:{value:.5},uDist:{value:1},uOpacity:{value:.85}},transparent:!0,depthWrite:!1,side:2,blending:2,vertexShader:i+`
uniform vec4 uBodies[12]; uniform float uEps[12]; uniform int uN;
uniform vec3 uCenter; uniform float uSize; uniform float uDepth;
varying vec2 vW; varying float vDepth; varying float vEdge;
void main(){
vec2 w = uCenter.xz + position.xy * uSize;
float h = 0.0;
for (int i = 0; i < 12; i++){
if (i >= uN) break;
vec2 d = w - uBodies[i].xz;
h += uBodies[i].w / sqrt(1.0 + dot(d, d) / (uEps[i] * uEps[i]));
}
vec3 p = vec3(w.x, uCenter.y - h * uDepth, w.y);
vW = w; vDepth = h; vEdge = length(position.xy);
gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
`+a+`}`,fragmentShader:s+`
uniform float uStep; uniform float uDist; uniform float uOpacity;
varying vec2 vW; varying float vDepth; varying float vEdge;
float gridLine(vec2 w, float s){
vec2 fw = fwidth(w / s);
vec2 g = abs(fract(w / s - 0.5) - 0.5) / (fw * 1.4 + 1e-6);
float l = 1.0 - min(min(g.x, g.y), 1.0);
return l * (1.0 - smoothstep(0.12, 0.4, max(fw.x, fw.y)));
}
float level(float s){
float x = log(s / uDist) * 0.4342945;
return smoothstep(-1.9, -1.25, x) * smoothstep(1.1, 0.45, x) * mix(0.55, 1.0, smoothstep(-1.6, -0.5, x));
}
void main(){
float s0 = uStep, s1 = uStep * 10.0, s2 = uStep * 100.0;
float line = max(max(gridLine(vW, s0) * level(s0), gridLine(vW, s1) * level(s1)), gridLine(vW, s2) * level(s2));
float edge = smoothstep(0.5, 0.28, vEdge);
float deep = clamp(vDepth * 1.4, 0.0, 1.0);
vec3 col = mix(vec3(0.25, 0.55, 1.0), vec3(0.75, 0.45, 1.0), deep);
float a = line * edge * uOpacity * (0.45 + 0.55 * deep);
gl_FragColor = vec4(col * a, a);
`+o+`}`})}function d(n,r=.5){return new t({uniforms:{uColor:{value:new e(n)},uOpacity:{value:r},uTime:{value:0}},transparent:!0,depthWrite:!1,side:2,blending:2,vertexShader:i+`
varying vec3 vN; varying vec3 vV;
void main(){
vec4 mv = modelViewMatrix * vec4(position, 1.0);
vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz);
gl_Position = projectionMatrix * mv;
`+a+`}`,fragmentShader:s+`
uniform vec3 uColor; uniform float uOpacity;
varying vec3 vN; varying vec3 vV;
void main(){
float f = 1.0 - abs(dot(normalize(vN), normalize(vV)));
float a = (pow(f, 3.0) * 0.9 + 0.04) * uOpacity;
gl_FragColor = vec4(uColor * a, a);
`+o+`}`})}function f(e,r=.2,{steps:c=140,disk:l=1,reach:u=16}={}){return new t({uniforms:{uSky:{value:e},uSkyK:{value:r},uCenter:{value:new n},uRs:{value:1},uN:{value:new n(.08,1,.12).normalize()},uTime:{value:0},uDisk:{value:l},uGain:{value:1}},transparent:!0,depthWrite:!1,vertexShader:i+`
varying vec3 vW; varying vec2 vQ;
void main(){ vQ = position.xy; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz;
gl_Position = projectionMatrix * viewMatrix * w; `+a+`}`,fragmentShader:s+`
uniform samplerCube uSky; uniform float uSkyK; uniform vec3 uCenter; uniform float uRs; uniform vec3 uN;
uniform float uTime; uniform float uDisk; uniform float uGain;
varying vec3 vW; varying vec2 vQ;
float hash(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
vec3 bb(float t){
t = clamp(t, 0.0, 2.2);
vec3 c = mix(vec3(0.55, 0.12, 0.02), vec3(1.0, 0.55, 0.18), smoothstep(0.15, 0.6, t));
c = mix(c, vec3(1.0, 0.9, 0.75), smoothstep(0.6, 1.1, t));
c = mix(c, vec3(0.75, 0.85, 1.0), smoothstep(1.1, 1.8, t));
return c * smoothstep(0.0, 0.35, t);
}
void main(){
float q = length(vQ);
float fade = 1.0 - smoothstep(${(u>16?u*.6:9).toFixed(1)}, ${(u>16?u*.98:15.5).toFixed(1)}, q);
if (fade <= 0.0) discard;
vec3 dir = normalize(vW - cameraPosition);
vec3 x = (cameraPosition - uCenter) / uRs;
${u>16?`
        vec3 toC = -x - dir * dot(-x, dir);          // từ tia tới tâm, vuông góc với tia
        float bi = length(toC), D = length(x);
        float al = (2.0 / bi + 2.945 / (bi * bi)) * 0.5 * (1.0 + sqrt(max(1.0 - bi * bi / (D * D), 0.0)));
        vec3 weak = normalize(dir * cos(al) + toC / bi * sin(al));
        float far = smoothstep(10.0, 14.0, bi);
        if (far >= 1.0) {
          gl_FragColor = vec4(textureCube(uSky, weak * vec3(-1.0, 1.0, 1.0)).rgb * uSkyK, fade);
          ${o}
          return;
        }`:``}
        // đưa điểm xuất phát vào trong mặt cầu bán kính 40 r_s (ngoài đó tia coi như thẳng)
        float b = dot(x, dir), c = dot(x, x) - 1600.0;
        float disc = b * b - c;
        if (c > 0.0) {
          if (disc < 0.0 || b > 0.0) discard;
          x += dir * (-b - sqrt(disc));
        }
        vec3 v = dir;
        float h2 = dot(cross(x, v), cross(x, v));
        vec3 col = vec3(0.0);
        float trans = 1.0;
        bool captured = false;
        float sPrev = dot(x, uN);
        for (int i = 0; i < ${c}; i++) {
          float r = length(x);
          if (r < 1.0) { captured = true; break; }
          if (r > 42.0 && dot(x, v) > 0.0) break;
          float dl = clamp(0.06 * r, 0.02, 1.6);
          // leapfrog (bán ẩn): ổn định, giữ h tốt
          vec3 a = -1.5 * h2 * x / pow(r, 5.0);
          v += a * dl * 0.5;
          x += v * dl;
          float r2 = length(x);
          a = -1.5 * h2 * x / pow(r2, 5.0);
          v += a * dl * 0.5;
          float s = dot(x, uN);
          if (uDisk > 0.5 && s * sPrev < 0.0) {
            // giao với mặt phẳng đĩa: nội suy điểm cắt
            vec3 xc = x - v * dl * (s / (s - sPrev + 1e-6));
            float rc = length(xc);
            if (rc > 3.0 && rc < 12.0) {
              vec3 ph = normalize(cross(uN, xc));          // chiều quay của đĩa
              float beta = sqrt(0.5 / rc);
              float gam = 1.0 / sqrt(1.0 - beta * beta);
              vec3 k = -normalize(v);                       // photon đi từ đĩa về máy quay
              float g = sqrt(1.0 - 1.0 / rc) / (gam * (1.0 - beta * dot(ph, k)));
              float T = pow(3.0 / rc, 0.75) * pow(max(1.0 - sqrt(3.0 / rc), 0.0), 0.25) * 2.3;
              float ang = atan(dot(xc, cross(uN, vec3(1.0, 0.0, 0.0))), dot(xc, vec3(1.0, 0.0, 0.0)));
              float sw = 0.6 + 0.4 * vnoise(vec2(ang * 5.0 - uTime * 2.2 / pow(rc, 1.5) * 6.0 + rc * 1.7, rc * 3.5));
              sw *= 0.75 + 0.25 * vnoise(vec2(ang * 13.0 - uTime * 3.0 / pow(rc, 1.5) * 6.0, rc * 9.0));
              float edge = smoothstep(3.0, 3.6, rc) * (1.0 - smoothstep(9.5, 12.0, rc));
              vec3 e = bb(T * g) * pow(g, 4.0) * sw * edge * 0.75 * uGain;
              float op = 0.92 * edge;
              col += trans * e;
              trans *= 1.0 - op;
              if (trans < 0.02) break;
            }
          }
          sPrev = s;
        }
        ${u>16?`v = mix(normalize(v), weak, far);`:``}
        vec3 bg = captured ? vec3(0.0) : textureCube(uSky, normalize(v) * vec3(-1.0, 1.0, 1.0)).rgb * uSkyK;
        // nén phần quá sáng của đĩa (giữ màu, không cháy trắng dưới bloom)
        float lum = max(col.r, max(col.g, col.b));
        col = col / (1.0 + 0.55 * lum);
        col += trans * bg;
        // mép tấm trong suốt dần: lộ cảnh thật phía sau (tia ở xa gần như không bị bẻ)
        gl_FragColor = vec4(col, fade);
      `+o+`}`})}export{l as a,d as i,c as n,f as r,u as t};