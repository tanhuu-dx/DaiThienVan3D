import{g as e,jn as t}from"./three.core-BJW1tNk1.js";import{a as n,c as r,l as i,n as a,r as o}from"./chunks-D9KyNNbz.js";function s(){return new t({uniforms:{uTime:{value:0},uColor:{value:new e(1,.9,.75)},uGain:{value:1.6},uBands:{value:0},uSpots:{value:1},uScale:{value:1}},vertexShader:r+`
varying vec3 vObj; varying vec3 vN; varying vec3 vV;
void main(){
vObj = position;
vec4 mv = modelViewMatrix * vec4(position, 1.0);
vN = normalize(normalMatrix * normal);
vV = -mv.xyz;
gl_Position = projectionMatrix * mv;
`+i+`}`,fragmentShader:o+n+`
uniform float uTime; uniform vec3 uColor; uniform float uGain; uniform float uBands; uniform float uSpots; uniform float uScale;
varying vec3 vObj; varying vec3 vN; varying vec3 vV;
void main(){
vec3 p = normalize(vObj);
float t = uTime;
float large = fbm(p * 2.0 * uScale + vec3(t * 0.012, 0.0, -t * 0.009));
float cells = snoise(p * 24.0 * uScale + vec3(0.0, t * 0.07, t * 0.035));
float fine = snoise(p * 64.0 * uScale - vec3(t * 0.12));
float gran = 0.5 + 0.5 * (0.7 * cells + 0.3 * fine);
float band = snoise(vec3(p.y * 9.0, p.y * 3.0 + large, t * 0.01)) * 0.5 + 0.5;
float spotN = fbm(p * 1.4 + vec3(-t * 0.002, 3.1, 0.0));
float spots = smoothstep(0.45, 0.6, spotN) * smoothstep(0.85, 0.35, abs(p.y)) * uSpots;
float mu = clamp(dot(normalize(vN), normalize(vV)), 0.0, 1.0);
float limb = pow(mu, 0.5);
float h = 0.6 + 0.28 * large + 0.24 * (gran - 0.5);
h = mix(h, 0.35 + 0.65 * band, uBands);
vec3 cool = uColor * vec3(0.75, 0.42, 0.25);
vec3 hot = uColor * 1.25 + vec3(0.12);
vec3 col = mix(cool, uColor, smoothstep(0.2, 0.6, h));
col = mix(col, hot, smoothstep(0.62, 0.95, h));
col *= mix(1.0, 0.18, spots);
col *= mix(0.32, 1.0, limb) * uGain;
gl_FragColor = vec4(col, 1.0);
`+a+`}`})}function c(){return new t({uniforms:{uTime:{value:0},uColor:{value:new e(1,.7,.35)},uIntensity:{value:1}},transparent:!0,depthWrite:!1,blending:2,vertexShader:r+`
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);`+i+`}`,fragmentShader:o+n+`
uniform float uTime; uniform vec3 uColor; uniform float uIntensity;
varying vec2 vUv;
void main(){
vec2 q = (vUv - 0.5) * 2.0;
float r = length(q);
float a = atan(q.y, q.x + 1e-5);
float k = 0.2 / max(r, 0.2);
float rays = snoise(vec3(cos(a) * 3.0, sin(a) * 3.0, uTime * 0.03)) * 0.5 + 0.5;
float rays2 = snoise(vec3(cos(a) * 11.0, sin(a) * 11.0, uTime * 0.05 + 4.0)) * 0.5 + 0.5;
float streak = mix(0.55, 1.35, rays) * mix(0.8, 1.2, rays2);
float glow = pow(k, 2.4) * 1.5 + pow(k, 1.2) * 0.2 * streak + pow(k, 6.0) * 2.2;
glow *= smoothstep(1.0, 0.55, r);
vec3 col = mix(uColor, vec3(1.0, 0.95, 0.88), pow(k, 3.0) * 0.6);
gl_FragColor = vec4(col * glow * uIntensity, 1.0);
`+a+`}`})}export{s as n,c as t};