import{jn as e}from"./three.core-BJW1tNk1.js";import{a as t,c as n,l as r,n as i,r as a}from"./chunks-D9KyNNbz.js";import{t as o}from"./starColor-CY6fu7AK.js";function s(s,{kind:c=s>7500?`hot`:`dwarf`,spin:l=0,flare:u=0,gain:d=1}={}){return new e({uniforms:{uCol:{value:o(s)},uT:{value:s},uTime:{value:0},uGain:{value:d},uSpin:{value:l},uFlare:{value:u},uGran:{value:{dwarf:1,hot:.12,giant:1.5,wd:.02}[c]},uCell:{value:c===`giant`?.22:1},uSpot:{value:+(c===`dwarf`)}},vertexShader:n+`
varying vec3 vN; varying vec3 vP; varying vec3 vW;
void main(){ vN = normalize(normalMatrix * normal); vP = position; vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz;
gl_Position = projectionMatrix * viewMatrix * w; `+r+`}`,fragmentShader:a+t+`
uniform vec3 uCol; uniform float uTime, uT, uGain, uSpin, uFlare, uGran, uCell, uSpot;
varying vec3 vN; varying vec3 vP; varying vec3 vW;
void main(){
vec3 V = normalize(cameraPosition - vW);
float mu = clamp(dot(normalize(vN), normalize((viewMatrix * vec4(V,0.0)).xyz)), 0.0, 1.0);
float ld = 1.0 - 0.4 * (1.0 - mu) - 0.25 * (1.0 - mu) * (1.0 - mu);
vec3 p = normalize(vP);
float px = length(fwidth(p));
float k1 = 22.0 * uCell, k2 = 55.0 * uCell;
vec3 q = p + 0.05 / uCell * 0.6 * vec3(snoise(p * 9.0 * uCell + uTime * 0.04), snoise(p * 9.0 * uCell + 5.0), snoise(p * 9.0 * uCell - uTime * 0.04 + 9.0));
float g1 = snoise(q * k1 + uTime * 0.05) * smoothstep(0.9, 0.25, px * k1), g2 = snoise(q * k2 - uTime * 0.1) * smoothstep(0.9, 0.25, px * k2);
float gran = 1.0 + uGran * (0.13 * (1.0 - 2.0 * pow(clamp(1.0 - abs(g1), 0.0, 1.0), 3.0)) * smoothstep(0.9, 0.25, px * k1) + 0.09 * g2);
float cool = smoothstep(6200.0, 3200.0, uT);
float sp = snoise(p * vec3(2.6, 4.2, 2.6) + 3.7) + 0.35 * snoise(p * 11.0);
float spot = uSpot * smoothstep(mix(0.95, 0.72, cool), mix(1.1, 0.98, cool), sp) * (0.45 + 0.4 * cool) * smoothstep(0.95, 0.6, abs(p.y));
float fac = uSpot * smoothstep(0.45, 0.7, sp) * (1.0 - smoothstep(0.7, 0.9, sp)) * (1.0 - mu) * 0.35;
vec3 tint = pow(uCol, vec3(2.6)) * vec3(1.06, 1.0, 0.94);
float eq = 1.0 - p.y * p.y;
ld *= 1.0 - 0.45 * uSpin * eq;
tint *= mix(vec3(1.0), vec3(1.0, 0.90, 0.78), uSpin * eq);
vec3 c = mix(tint, uCol * uCol * tint * vec3(1.0, 0.86, 0.68), (1.0 - ld) * (1.0 - 0.7 * smoothstep(7000.0, 9000.0, uT))) * ld * max(gran, 0.0) * (1.0 - spot + fac) * mix(1.12, 1.55, cool);
float n = floor(uTime / 14.0), t = fract(uTime / 14.0) * 14.0;
vec3 fp = normalize(vec3(sin(n * 12.9), 0.6 * sin(n * 4.1), cos(n * 12.9)) + 1e-3);
c += uFlare * vec3(0.9, 1.0, 1.25) * 3.5 * smoothstep(0.0, 0.35, t) * exp(-t * 0.7) * smoothstep(0.985, 1.0, dot(p, fp) + 0.004 * snoise(p * 30.0));
gl_FragColor = vec4(c * uGain, 1.0);
`+i+`}`})}export{s as t};