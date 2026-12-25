import{i as e,n as t,t as n}from"./jsx-runtime-DyZJNswf.js";import{t as r}from"./shader-utilities-49WvyXJL.js";var i=e(t(),1),a=n();function o(e){let t=new MutationObserver(e);return t.observe(document.documentElement,{attributes:!0,attributeFilter:[`class`]}),()=>t.disconnect()}var s=()=>document.documentElement.classList.contains(`dark`);function c(){return(0,i.useSyncExternalStore)(o,s,()=>!1)}var l=`#version 300 es
// one triangle that covers the whole canvas, no buffers needed
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,u=`#version 300 es
precision highp float;

uniform vec2 u_res;        // canvas size, device px
uniform float u_dpr;       // device px per css px
uniform float u_time;      // animation clock, seconds (already scaled by speed)
uniform float u_age;       // seconds of motion played since the surface first showed; large when still
uniform vec2 u_pointer;    // pointer position, device px, y up
uniform float u_pointerAmt; // 0..1, eased: how present the pointer is
uniform vec2 u_trail;      // a lazier point following u_pointer, device px, y up
uniform vec3 u_colors[6];  // palette, OKLab
uniform int u_count;       // palette size
uniform vec3 u_bg;         // page background, OKLab
uniform float u_dark;      // 0 light .. 1 dark, eased during a theme change
uniform float u_grain;     // film grain strength
uniform float u_grainSize; // grain speck size, device px
const int RIPPLE_COUNT = 8; // click rings alive at once (must match RIPPLES below)
uniform vec3 u_ripples[RIPPLE_COUNT]; // click rings: position (device px, y up) and age (seconds)
uniform vec3 u_trailPts[16]; // the pointer's recent path, newest first: position and strength 0..1
uniform int u_trailCount;

out vec4 outColor;

// "Hash without Sine", Copyright (c) 2014 David Hoskins. MIT License:
// https://www.shadertoy.com/view/4djSRW
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}


// 3D simplex noise by Ian McEwan, Ashima Arts, and Stefan Gustavson.
// Copyright (C) 2011 Ashima Arts. Copyright (C) 2011-2016 Stefan Gustavson.
// Distributed under the MIT License: https://github.com/stegu/webgl-noise
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(i.z + vec4(0.0, i1.z, i2.z, 1.0)) + i.y + vec4(0.0, i1.y, i2.y, 1.0)) + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}

vec3 oklabToLinear(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l; m = m * m * m; s = s * s * s;
  return vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  );
}

vec3 linearToSrgb(vec3 c) {
  c = clamp(c, 0.0, 1.0);
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}

// rings sent out by clicks: 1 on a ring's crest, fading as it travels outward
float ripples(vec2 frag) {
  float sum = 0.0;
  for (int i = 0; i < RIPPLE_COUNT; i++) {
    vec3 r = u_ripples[i];
    if (r.z < 0.0 || r.z > 3.0) continue;
    float d = length(frag - r.xy) - r.z * 460.0 * u_dpr;
    float w = 34.0 * u_dpr;
    float life = 1.0 - r.z / 3.0;
    sum += exp(-d * d / (w * w)) * life * life;
  }
  return sum;
}

// distance from p to the segment between the trail and the pointer: a light shaped like a soft
// comet while the pointer moves, and a plain circle once it rests
float pointerDist(vec2 p, float trail) {
  vec2 a = u_pointer;
  vec2 b = mix(u_pointer, u_trail, trail);
  vec2 ab = b - a;
  float h = clamp(dot(p - a, ab) / max(dot(ab, ab), 1e-4), 0.0, 1.0);
  return length(p - a - ab * h);
}

// the pointer's recent path as a soft stroke: 1 near the newest points, tapering (in width and
// strength) toward the oldest. Each segment between path points is a capsule.
float trailField(vec2 p, float radius) {
  float best = 0.0;
  for (int i = 0; i < 15; i++) {
    if (i + 1 >= u_trailCount) break;
    vec3 a = u_trailPts[i];
    vec3 b = u_trailPts[i + 1];
    vec2 ab = b.xy - a.xy;
    float h = clamp(dot(p - a.xy, ab) / max(dot(ab, ab), 1e-4), 0.0, 1.0);
    float s = mix(a.z, b.z, h);
    float r = radius * (0.35 + 0.65 * s);
    float d = length(p - a.xy - ab * h);
    best = max(best, exp(-d * d / (r * r)) * s);
  }
  if (u_trailCount == 1) {
    float d = length(p - u_trailPts[0].xy);
    best = exp(-d * d / (radius * radius)) * u_trailPts[0].z;
  }
  return best;
}

// mixes two OKLab colours in OKLCH: lightness and chroma blend straight, hue goes the short way
// round, so the middle of a mix stays as vivid as its ends instead of passing through grey
vec3 mixLch(vec3 a, vec3 b, float t) {
  float ca = length(a.yz);
  float cb = length(b.yz);
  float ha = atan(a.z, a.y);
  float hb = atan(b.z, b.y);
  // a near-grey has no real hue of its own: borrow the other colour's
  if (ca < 0.02) ha = hb;
  if (cb < 0.02) hb = ha;
  float dh = mod(hb - ha + 3.14159265, 6.2831853) - 3.14159265;
  float h = ha + dh * t;
  float c = mix(ca, cb, t);
  return vec3(mix(a.x, b.x, t), c * cos(h), c * sin(h));
}

// palette as a ramp, blended in OKLCH: 0 is the first colour, 1 the last
vec3 paletteRampLch(float x) {
  float f = clamp(x, 0.0, 1.0) * float(u_count - 1);
  int i = min(int(floor(f)), u_count - 2);
  return mixLch(u_colors[i], u_colors[i + 1], smoothstep(0.0, 1.0, f - float(i)));
}

// palette as a loop: 0..1 runs through every colour and back to the first
vec3 paletteLoop(float x) {
  float f = fract(x) * float(u_count);
  int i = int(floor(f));
  int j = i + 1 >= u_count ? 0 : i + 1;
  return mix(u_colors[i], u_colors[j], smoothstep(0.0, 1.0, fract(f)));
}

// palette as a ramp: 0 is the first colour, 1 the last
vec3 paletteRamp(float x) {
  float f = clamp(x, 0.0, 1.0) * float(u_count - 1);
  int i = min(int(floor(f)), u_count - 2);
  return mix(u_colors[i], u_colors[i + 1], smoothstep(0.0, 1.0, f - float(i)));
}
`,d=`
void main() {
  vec3 c = linearToSrgb(shade(gl_FragCoord.xy));
  // grain, plus a touch of per-pixel dither so slow gradients never band
  c += (hash12(floor(gl_FragCoord.xy / u_grainSize)) - 0.5) * u_grain;
  c += (hash12(gl_FragCoord.xy + 17.0) - 0.5) * (1.5 / 255.0);
  outColor = vec4(c, 1.0);
}
`,f=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,p=e=>{let t=e.trim().replace(/^#/,``);t.length===3&&(t=[...t].map(e=>e+e).join(``));let n=parseInt(t.slice(0,6),16);return Number.isNaN(n)?[.5,.5,.5]:[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]};function m(e){let[t,n,r]=p(e).map(f),i=Math.cbrt(.4122214708*t+.5363325363*n+.0514459929*r),a=Math.cbrt(.2119034982*t+.6806995451*n+.1073969566*r),o=Math.cbrt(.0883024619*t+.2817188376*n+.6299787005*r);return[.2104542553*i+.793617785*a-.0040720468*o,1.9779984951*i-2.428592205*a+.4505937099*o,.0259040371*i+.7827717662*a-.808675766*o]}function h(e,t,n=`nearest`){return r=>{let i=b(r,l,e);if(!i)return null;let a=!!r.getExtension(`EXT_color_buffer_float`),o=r.createTexture(),s=r.createFramebuffer(),c=0,u=0,d=new Map,f=e=>(d.has(e)||d.set(e,r.getUniformLocation(i,e)),d.get(e));return{render(e,r){let[l,d]=t(r),p=Math.max(1,l),m=Math.max(1,d);if(p!==c||m!==u){c=p,u=m,e.bindTexture(e.TEXTURE_2D,o),a?e.texImage2D(e.TEXTURE_2D,0,e.RGBA16F,p,m,0,e.RGBA,e.HALF_FLOAT,null):e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,p,m,0,e.RGBA,e.UNSIGNED_BYTE,null);let t=n===`nearest`?e.NEAREST:e.LINEAR;e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,n===`mipmap`?e.LINEAR_MIPMAP_LINEAR:t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindFramebuffer(e.FRAMEBUFFER,s),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,o,0)}e.bindFramebuffer(e.FRAMEBUFFER,s),e.viewport(0,0,p,m),e.useProgram(i),e.uniform2f(f(`u_res`),r.width,r.height),e.uniform2f(f(`u_texRes`),p,m),e.uniform1f(f(`u_dpr`),r.dpr),e.uniform1f(f(`u_time`),r.time),e.uniform1f(f(`u_age`),r.age),e.uniform2f(f(`u_trail`),r.lag[0],r.lag[1]),e.uniform2f(f(`u_pointer`),r.pointer[0],r.pointer[1]),e.uniform1f(f(`u_pointerAmt`),r.pointerAmt),e.uniform3fv(f(`u_trailPts`),r.trail),e.uniform1i(f(`u_trailCount`),r.trailCount),e.uniform3fv(f(`u_colors`),r.colors),e.uniform1i(f(`u_count`),r.colorCount);for(let[t,n]of Object.entries(r.uniforms))e.uniform1f(f(t),n);return e.drawArrays(e.TRIANGLES,0,3),e.bindTexture(e.TEXTURE_2D,o),n===`mipmap`&&e.generateMipmap(e.TEXTURE_2D),o},dispose(e){e.deleteProgram(i),e.deleteTexture(o),e.deleteFramebuffer(s)}}}}var g={light:m(`#ffffff`),dark:m(`#0a0a0a`)},_=6,ee=8,te=3,ne=16,v=[1,.75,.5],re=1/48,ie=.75;function y(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS)&&!e.isContextLost()?(console.error(e.getShaderInfoLog(r)),e.deleteShader(r),null):r}function b(e,t,n){let r=y(e,e.VERTEX_SHADER,t),i=y(e,e.FRAGMENT_SHADER,n);if(!r||!i)return null;let a=e.createProgram();return e.attachShader(a,r),e.attachShader(a,i),e.linkProgram(a),e.deleteShader(r),e.deleteShader(i),!e.getProgramParameter(a,e.LINK_STATUS)&&!e.isContextLost()?(console.error(e.getProgramInfoLog(a)),null):a}function x(e,t,n,r){let i=e.getExtension(`KHR_parallel_shader_compile`);if(!i)return Promise.resolve(b(e,t,n));let a=[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]].map(([t,n])=>{let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}),o=e.createProgram();for(let t of a)e.attachShader(o,t);return e.linkProgram(o),new Promise(t=>{let n=n=>{if(!n&&!e.isContextLost()){for(let t of a){let n=e.getShaderInfoLog(t);n&&console.error(n)}console.error(e.getProgramInfoLog(o))}for(let t of a)e.deleteShader(t);n||e.deleteProgram(o),t(n?o:null)},s=()=>{if(r?.()||e.isContextLost())return n(!1);e.getProgramParameter(o,i.COMPLETION_STATUS_KHR)?n(!!e.getProgramParameter(o,e.LINK_STATUS)):requestAnimationFrame(s)};s()})}var S=e=>m(e)[0]<.6,ae=e=>{let t=e.filter(Boolean).slice(0,_);t.length===0&&t.push(`#808080`),t.length===1&&t.push(t[0]);let n=new Float32Array(18);return t.forEach((e,t)=>n.set(m(e),t*3)),{data:n,count:t.length}};function C({shader:e,uniforms:t,vectors:n,colors:o,speed:s,animate:f,interactive:p,grain:h,grainSize:_=1,seed:y=0,background:C=``,backgroundDark:w=``,ripples:T=!1,follow:E=.6,trailLife:D=.9,prepass:O,plainShader:k,maxDpr:A=1.5,maxFps:j=60,fallback:M,prewarm:N=!1,revealWhen:P,className:F,style:I,children:L}){let R=(0,i.useRef)(null),z=c(),[B,V]=(0,i.useState)(!1),H={uniforms:t,vectors:n,speed:s,animate:f,interactive:p,grain:h,grainSize:_,seed:y,background:C,backgroundDark:w,ripples:T,follow:E,trailLife:D,prepass:O,maxDpr:A,maxFps:j,dark:z,colorKey:o.join(`,`),revealWhen:P},U=(0,i.useRef)(H),W=(0,i.useRef)(()=>{});(0,i.useEffect)(()=>{U.current=H,W.current()}),(0,i.useEffect)(()=>{let t=R.current;if(!t)return;let n=()=>{let n=document.createElement(`canvas`);n.setAttribute(`aria-hidden`,`true`),n.className=`pointer-events-none absolute inset-0 -z-10 size-full`;let r=n.getContext(`webgl2`,{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:`low-power`});if(!r){V(!0);return}let i=r,a=t,o=null,s=null,c=new Map,f=e=>(c.has(e)||c.set(e,i.getUniformLocation(o,e)),c.get(e)),p=()=>(s=U.current.prepass?.(i)??null,o=b(i,l,u+(!s&&k?k:e)+d),c=new Map,o&&i.useProgram(o),!!o),h=!1,_;return(async()=>(s=U.current.prepass?.(i)??null,o=await x(i,l,u+(!s&&k?k:e)+d,()=>h),c=new Map,o&&i.useProgram(o),!!o))().then(e=>{h||(e?_=y():V(!0))}),()=>{h=!0,_?_():(s?.dispose(i),i.getExtension(`WEBGL_lose_context`)?.loseContext())};function y(){let e=window.matchMedia(`(prefers-reduced-motion: reduce)`),t=1,r=1,c=0,l=v[0],u=!0,d=!1,h=0,_=0,y=0,b=12,x=0,C=()=>document.documentElement.classList.contains(`dark`),w=()=>U.current.background&&!U.current.backgroundDark?S(U.current.background):C(),T=+!!w(),E={key:``,data:new Float32Array(18),count:2},D={x:0,y:0,lx:0,ly:0,tx:0,ty:0,amt:0,inside:!1,seen:!1},O=Array.from({length:ee},()=>({x:0,y:0,start:-1/0})),k=new Float32Array(24),A=[],j=new Float32Array(48),M=`-`,P=g.light,F=g.dark,I=0,L=0,R=0,z=()=>{let e=a.getBoundingClientRect();t=Math.max(1,e.width),r=Math.max(1,e.height);let i=Math.min(window.devicePixelRatio||1,U.current.maxDpr)*l,o=Math.max(1,Math.round(t*i)),s=Math.max(1,Math.round(r*i));return n.width===o&&n.height===s?!1:(n.width=o,n.height=s,!0)},B=()=>{if(d||!o)return;let r=U.current;E.key!==r.colorKey&&(E={key:r.colorKey,...ae(r.colorKey.split(`,`))});let a=n.width/t;M!==r.background+r.backgroundDark&&(M=r.background+r.backgroundDark,P=r.background?m(r.background):g.light,F=r.background?m(r.backgroundDark||r.background):g.dark);let c=P.map((e,t)=>e+(F[t]-e)*T),l=performance.now()/1e3;O.forEach((e,t)=>k.set([e.x*a,e.y*a,l-e.start],t*3)),j.fill(0),A.forEach((e,t)=>{let n=Math.min(1,(l-e.t)/r.trailLife);j.set([e.x*a,e.y*a,1-n*n*(3-2*n)],t*3)});let u=null,p=r.animate&&r.speed>0&&!e.matches&&!N?x:1e4;s&&(u=s.render(i,{width:n.width,height:n.height,dpr:a,time:b+r.seed*37.1,age:p,lag:[D.lx*a,D.ly*a],pointer:[D.x*a,D.y*a],pointerAmt:D.amt,trail:j,trailCount:A.length,colors:E.data,colorCount:E.count,ripples:k,uniforms:r.uniforms??{}}),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindVertexArray(null),i.disable(i.BLEND),i.colorMask(!0,!0,!0,!0),i.useProgram(o)),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,u),i.uniform1i(f(`u_tex`),0),i.viewport(0,0,n.width,n.height),i.uniform2f(f(`u_res`),n.width,n.height),i.uniform1f(f(`u_dpr`),a),i.uniform1f(f(`u_time`),b+r.seed*37.1),i.uniform1f(f(`u_age`),p),i.uniform2f(f(`u_pointer`),D.x*a,D.y*a),i.uniform2f(f(`u_trail`),D.lx*a,D.ly*a),i.uniform1f(f(`u_pointerAmt`),D.amt),i.uniform3fv(f(`u_colors`),E.data),i.uniform1i(f(`u_count`),E.count),i.uniform3f(f(`u_bg`),c[0],c[1],c[2]),i.uniform1f(f(`u_dark`),T),i.uniform1f(f(`u_grain`),r.grain),i.uniform1f(f(`u_grainSize`),Math.max(1,r.grainSize*a)),i.uniform3fv(f(`u_ripples`),k),i.uniform3fv(f(`u_trailPts`),j),i.uniform1i(f(`u_trailCount`),A.length);for(let[e,t]of Object.entries(r.uniforms??{}))i.uniform1f(f(e),t);for(let[e,[t,n,a]]of Object.entries(r.vectors??{}))i.uniform3f(f(e),t,n,a);i.drawArrays(i.TRIANGLES,0,3)},H=()=>n.isConnected&&u&&!document.hidden&&!d,G=()=>{!h&&H()&&(h=requestAnimationFrame(q))},K=(e,t,n,r,i)=>{let a=e+(t-e)*(1-Math.exp(-n*r));return Math.abs(t-a)<i?t:a};function q(t){if(h=0,!H()){_=0;return}let n=1e3/U.current.maxFps;if(_&&t<y-2){h=requestAnimationFrame(q);return}y=_&&t-y<n?y+n:t+n;let r=_?Math.min((t-_)/1e3,.1):0;_=t;let i=U.current,a=e.matches,o=i.animate&&i.speed>0&&!a;o&&(b+=r*i.speed,x+=r);let s=+!!w(),u=document.documentElement.hasAttribute(`data-theme-reveal`);T=a||u?s:K(T,s,7,r,.002);let d=i.interactive&&!a&&D.inside?1:0;!i.interactive||a?(D.inside=!1,D.amt=0,A.length=0):D.amt=K(D.amt,d,3.5,r,.002);let f=28*(1/9)**Math.min(1,Math.max(0,i.follow));D.x=K(D.x,D.tx,f,r,.1),D.y=K(D.y,D.ty,f,r,.1),D.lx=K(D.lx,D.x,f*.35,r,.1),D.ly=K(D.ly,D.y,f*.35,r,.1);let p=t/1e3;for(;A.length&&p-A[A.length-1].t>i.trailLife;)A.pop();if(D.amt>0&&i.interactive&&!a){let e=A[0];(!e||Math.hypot(e.x-D.x,e.y-D.y)>6)&&(A.unshift({x:D.x,y:D.y,t:p}),A.length>ne&&A.pop())}o&&r>0&&x>ie&&c<v.length-1&&(I+=r,L++,R=Math.max(R,r),I>=1&&L>=6&&((I-R)/(L-1)>Math.max(re,1.25/U.current.maxFps)&&(l=v[++c],z()),I=0,L=0,R=0)),B();let m=O.some(e=>t/1e3-e.start<te)||A.length>0||T!==s||D.amt!==d||D.amt>0&&(D.x!==D.tx||D.y!==D.ty||D.lx!==D.x||D.ly!==D.y);o||m?G():_=0}W.current=()=>{n.isConnected&&(z()&&B(),!h&&H()&&(_=0,h=requestAnimationFrame(q)))};let J=t=>{if(!U.current.interactive||e.matches)return;let n=a.getBoundingClientRect();D.tx=t.clientX-n.left,D.ty=n.bottom-t.clientY,D.inside=t.clientX>=n.left&&t.clientX<=n.right&&t.clientY>=n.top&&t.clientY<=n.bottom,D.seen&&D.amt!==0||(D.x=D.lx=D.tx,D.y=D.ly=D.ty,D.seen=!0),U.current.interactive&&G()},oe=t=>{if(J(t),!U.current.ripples||!U.current.interactive||!D.inside||e.matches)return;let n=O.reduce((e,t)=>t.start<e.start?t:e);Object.assign(n,{x:D.tx,y:D.ty,start:performance.now()/1e3}),G()},Y=()=>{D.inside&&(D.inside=!1,G())},X=()=>{_=0,G()},se=new ResizeObserver(()=>{n.isConnected&&z()&&(B(),G())});se.observe(a);let ce=new IntersectionObserver(([e])=>{u=e.isIntersecting,_=0,G()});ce.observe(a);let le=e=>{e.preventDefault(),d=!0,cancelAnimationFrame(h),h=0},ue=()=>{d=!1,p()?G():(n.remove(),V(!0))};window.addEventListener(`pointermove`,J,{passive:!0}),window.addEventListener(`pointerdown`,oe,{passive:!0}),document.documentElement.addEventListener(`pointerleave`,Y),window.addEventListener(`blur`,Y),document.addEventListener(`visibilitychange`,X),e.addEventListener(`change`,X),n.addEventListener(`webglcontextlost`,le),n.addEventListener(`webglcontextrestored`,ue);let Z=a.getBoundingClientRect(),de=!e.matches&&Z.bottom>0&&Z.top<innerHeight&&Z.right>0&&Z.left<innerWidth&&(a.checkVisibility?.({opacityProperty:!0,visibilityProperty:!0})??!1);de&&(n.style.opacity=`0`,n.style.transition=`opacity 500ms ease-out`),t=n.width,r=n.height,B();let Q=i.fenceSync(i.SYNC_GPU_COMMANDS_COMPLETE,0);i.flush();let fe=performance.now()+1e3,$=0,pe=()=>{!d&&performance.now()<fe&&(U.current.revealWhen?.()===!1||Q&&i.clientWaitSync(Q,0,0)===i.TIMEOUT_EXPIRED)?$=requestAnimationFrame(pe):(Q&&i.deleteSync(Q),a.prepend(n),z(),B(),de&&($=requestAnimationFrame(()=>n.style.opacity=`1`)),G())};return pe(),()=>{cancelAnimationFrame($),cancelAnimationFrame(h),W.current=()=>{},se.disconnect(),ce.disconnect(),window.removeEventListener(`pointermove`,J),window.removeEventListener(`pointerdown`,oe),document.documentElement.removeEventListener(`pointerleave`,Y),window.removeEventListener(`blur`,Y),document.removeEventListener(`visibilitychange`,X),e.removeEventListener(`change`,X),n.removeEventListener(`webglcontextlost`,le),n.removeEventListener(`webglcontextrestored`,ue),s?.dispose(i),i.getExtension(`WEBGL_lose_context`)?.loseContext(),n.remove()}}},r=!1,i=0,a,o=`requestIdleCallback`in window,s=()=>{r||(a=n())},c=new IntersectionObserver(([e])=>{e.isIntersecting&&(c.disconnect(),i=o?requestIdleCallback(s,{timeout:1e3}):window.setTimeout(s,1))},{rootMargin:`50% 0px`});return N?i=o?requestIdleCallback(s,{timeout:1e3}):window.setTimeout(s,1):c.observe(t),()=>{r=!0,c.disconnect(),o?cancelIdleCallback(i):clearTimeout(i),a?.()}},[e,k,N]);let G=C||`#ffffff`,K=w||C||`#0a0a0a`,q=M(S(G),G),J=M(S(K),K);return(0,a.jsx)(`div`,{ref:R,className:r(`relative isolate overflow-hidden [background:var(--shader-fallback)] dark:[background:var(--shader-fallback-dark)]`,F),"data-fallback":B||void 0,style:{"--shader-fallback":q,"--shader-fallback-dark":J,...I},children:L})}export{h as i,C as n,m as r,u as t};