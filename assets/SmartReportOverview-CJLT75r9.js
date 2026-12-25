const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/SmartReportCase-C49lKwfQ.js","assets/jsx-runtime-DyZJNswf.js","assets/ChapterRail-BF-8XHpS.js","assets/ChapterRail-CUnZM8D1.css","assets/demo-player-DtednSRQ.js","assets/video-retry-Dc3cW9yl.js","assets/SmartReportCase-BHxiXm8l.css","assets/distill-entry-BqwOtAwe.js","assets/distill-entry-VsJNeA8k.css"])))=>i.map(i=>d[i]);
import{i as e,n as t,t as n}from"./jsx-runtime-DyZJNswf.js";import{t as r}from"./react-dom-DdqeDuuV.js";import{t as i}from"./ProjectCaseOverlay-ntQZ9Ci-.js";import{t as a}from"./ChapterRail-BF-8XHpS.js";import{t as o}from"./preload-helper-BLdHbfdN.js";import{n as s}from"./demo-player-DtednSRQ.js";import{n as c,r as l,t as u}from"./ShaderSurface-CW5aPGbY.js";import"./shader-utilities-49WvyXJL.js";var d=e(t(),1),f=r(),p=n();function m(){return(0,p.jsxs)(`section`,{className:`sr-industry`,"data-sr-anchor":`background`,tabIndex:-1,"aria-labelledby":`sr-industry-title`,children:[(0,p.jsx)(a,{titleId:`smartreport-case-title`,currentChapter:`background`,inactiveMarker:`43118e49-7dcd-4c5a-9e48-5c6697b30135.svg`,"data-sr-industry-text":``}),(0,p.jsxs)(`div`,{className:`sr-industry__frame`,children:[(0,p.jsxs)(`h2`,{className:`sr-industry__chapter`,"data-sr-industry-text":``,children:[(0,p.jsx)(`span`,{children:`01`}),` 项目背景`]}),(0,p.jsxs)(`div`,{className:`sr-industry__copy`,children:[(0,p.jsx)(`h3`,{id:`sr-industry-title`,"data-sr-industry-text":``,children:`1.1 从全桥讲到施工平台，镜头怎么跟上？`}),(0,p.jsx)(`p`,{className:`sr-industry__summary`,"data-sr-industry-text":``,children:`工程师用全景介绍完大桥，下一页要讲装载机在哪儿作业。全景里看不清设备，现场拉近镜头又会打断讲解。我让工程师在备稿时选好角度。翻到「水上施工平台」这一页，听众就能对着平台近景看设备清单。`}),(0,p.jsx)(`p`,{className:`sr-industry__role`,"data-sr-industry-text":``,children:`我负责智述的交互与视觉设计，参与用户访谈，搭建 Figma 组件库并整理交互规范。`})]})]})]})}var h=`/smartreport/`,g=h+`case/`,_=`smartreport-case-title`,v=`Smart Report 智述 | 陈江滔作品集`,y=`Smart Report 智述 · 完整案例 | 陈江滔作品集`,b=()=>o(()=>import(`./SmartReportCase-C49lKwfQ.js`),__vite__mapDeps([0,1,2,3,4,5,6])),x=(0,d.lazy)(b),S=()=>{b().catch(()=>{})};function C(e){return location.pathname===e||location.pathname+`/`===e}function w({phase:e,close:t,finishClose:n}){let r=(0,d.useRef)(null);return(0,p.jsx)(i,{titleId:_,transition:`detail`,opening:e===`opening`,closing:e===`closing`,onClose:t,onCloseComplete:n,children:(0,p.jsx)(`div`,{className:`sr-case project-case__body`,ref:r,children:(0,p.jsxs)(`div`,{className:`sr-case__stage`,children:[(0,p.jsx)(`div`,{className:`sr-case__controls`,children:(0,p.jsxs)(`button`,{type:`button`,className:`portfolio-close sr-cover__close`,"aria-label":`Close，返回 Smart Report 项目页`,onClick:t,children:[`Close`,(0,p.jsx)(`span`,{className:`portfolio-close__icon`,"aria-hidden":`true`})]})}),(0,p.jsx)(m,{}),(0,p.jsx)(d.Suspense,{fallback:null,children:(0,p.jsx)(x,{pageRef:r,active:e!==`closing`})})]})})})}function T(){let[e,t]=(0,d.useState)(null),n=(0,d.useRef)(!1),r=(0,d.useRef)(null);(0,d.useLayoutEffect)(()=>{C(g)&&t(`direct`);function e(){n.current=!1,C(g)?t(`opening`):C(h)?t(e=>e&&`closing`):t(null)}return window.addEventListener(`popstate`,e),()=>window.removeEventListener(`popstate`,e)},[]),(0,d.useLayoutEffect)(()=>{C(g)?document.title=y:C(h)&&(document.title=v,!e&&r.current?.isConnected&&r.current.focus({preventScroll:!0}))},[e]);function i(e){e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||(e.preventDefault(),C(h)&&!n.current&&(r.current=e.currentTarget,history.pushState({...history.state,fromSmartReportOverview:!0},``,r.current.href),t(`opening`)))}function a(){C(g)&&!n.current&&(history.state?.fromSmartReportOverview&&history.length>1?(n.current=!0,history.back()):(history.replaceState(history.state,``,h),t(`closing`)))}let o=e&&(0,f.createPortal)((0,p.jsx)(w,{phase:e,close:a,finishClose:()=>t(null)}),document.body);return{href:g,open:i,preload:S,showing:!!e||C(g),layer:o}}var E=e=>{let t=e<=.0031308?e*12.92:1.055*e**(1/2.4)-.055;return Math.round(Math.min(1,Math.max(0,t))*255).toString(16).padStart(2,`0`)};function D(e,t,n){for(let r=0;r<24;r++,t*=.9){let i=t*Math.cos(n),a=t*Math.sin(n),o=(e+.3963377774*i+.2158037573*a)**3,s=(e-.1055613458*i-.0638541728*a)**3,c=(e-.0894841775*i-1.291485548*a)**3,l=[4.0767416621*o-3.3077115913*s+.2309699292*c,-1.2684380046*o+2.6097574011*s-.3413193965*c,-.0041960863*o-.7034186147*s+1.707614701*c];if(l.every(e=>e>=-.001&&e<=1.001)||r===23)return`#${l.map(E).join(``)}`}return`#000000`}function O(e,t){let[,n,r]=c(e),i=Math.hypot(n,r),a=Math.atan2(r,n);return t.map(([e,t,n])=>D(e,i*t,a+n))}function k(e,t,n){let r=t?.filter(Boolean).slice(0,6);return r&&r.length>=2?r:O(e,n)}var A=`
float terrain(vec2 p, float t) {
  // a slow warp bends the landforms into ridges and valleys instead of round blobs
  p += 0.28 * vec2(snoise(vec3(p * 0.45, t * 0.7)), snoise(vec3(p * 0.45 + 7.3, t * 0.7)));
  float h = snoise(vec3(p * 0.9, t)) * 0.62;
  h += snoise(vec3(p * 2.1 + 3.7, t * 1.3)) * 0.26;
  h += snoise(vec3(p * 4.6 - 1.9, t * 1.7)) * 0.1;
  return h * 0.5 + 0.5;
}
`,j=`
uniform float u_density;   // contour steps across the full height range
uniform float u_thickness; // line width, css px
uniform float u_scale;     // size of the landforms
uniform float u_major;     // every Nth line is an index line; 0 for none
uniform float u_fill;      // tint between the lines by height
uniform float u_relief;    // strength of the hill shading
uniform float u_fade;      // how far the lines fade toward the edges
uniform float u_hill;      // height of the hill the pointer raises
${A}

vec3 shade(vec2 frag) {
  float t = u_time * 0.03;
  vec2 css = frag / u_dpr;
  float unit = 560.0 * u_scale; // css px per terrain unit
  vec2 p = css / unit + vec2(t * 0.6, t * 0.25);
  float h = terrain(p, t);

  vec2 dp = (frag - u_pointer) / u_dpr;
  float near = exp(-dot(dp, dp) / (260.0 * 260.0)) * u_pointerAmt;
  float hill = exp(-dot(dp, dp) / (150.0 * 150.0)) * u_pointerAmt * u_hill;
  h += hill * 0.18;

  // hill shading: slope per css px, lit from the upper left
  vec2 slope = vec2(dFdx(h), dFdy(h)) / u_dpr * unit;
  vec3 n = normalize(vec3(-slope * 0.9, 1.0));
  float lambert = dot(n, normalize(vec3(-0.55, 0.6, 0.6))) - 0.6;

  float v = h * u_density;
  float fw = max(fwidth(v), 1e-5);
  float idx = floor(v + 0.5);
  float major = u_major > 0.5 && mod(idx, u_major) < 0.5 ? 1.0 : 0.0;
  // device px to the nearest line, and the line's half width
  float d = abs(fract(v + 0.5) - 0.5) / fw;
  float w = u_thickness * u_dpr * (1.0 + major * 0.7) * (1.0 + hill * 0.5) * 0.5;
  float line = 1.0 - smoothstep(w - 0.65, w + 0.65, d);
  float crowd = smoothstep(0.1, 0.32, w * fw);
  // lines closer together than a few widths blur into their average coverage
  line = mix(line, min(2.0 * w * fw, 1.0) * 0.7, crowd);
  // index lines carry a soft halo on dark pages
  float halo = exp(-d / (6.0 * u_dpr)) * major * (1.0 - crowd) * 0.35 * u_dark;

  // fade toward the edges, softer along the long side
  vec2 e = abs(frag / u_res - 0.5) * 2.0;
  float edge = 1.0 - u_fade * smoothstep(0.35, 1.05, length(e * vec2(0.85, 1.0)));

  // ground: page colour, tinted by height and lit by the slope
  float lift = u_fill * (0.04 + 0.14 * h * h) + u_relief * lambert * mix(0.06, 0.09, u_dark);
  vec3 ground = mix(u_bg, paletteRampLch(mix(0.62, 0.42, u_dark) + (h - 0.5) * 0.4), clamp(lift, 0.0, 1.0));
  ground.x += u_relief * lambert * mix(0.035, 0.03, u_dark);

  // lines: deeper shades on light pages, brighter ones on dark; higher ground and index lines stand out
  float tone = mix(0.12 + 0.4 * h, 0.45 + 0.5 * h, u_dark) + major * mix(-0.08, 0.1, u_dark) + near * mix(-0.05, 0.12, u_dark);
  vec3 ink = paletteRampLch(clamp(tone, 0.0, 1.0));
  float alpha = line * (mix(0.32, 0.3, u_dark) + 0.25 * h + major * 0.38 + near * 0.35);
  vec3 col = mix(ground, ink, clamp(alpha * edge, 0.0, 1.0));
  col = mix(col, ink, clamp(halo * edge, 0.0, 1.0));
  return oklabToLinear(col);
}
`,M=`
uniform float u_angle;  // camera tilt down from level, degrees
uniform float u_height; // relief height

const float FOCAL = 1.6;
const float CAM_Y = 2.2;
const float ZMIN = 0.35;
const float ZFAR = 16.0;

vec3 rayDir(vec2 frag) {
  vec2 s = (frag - 0.5 * u_res) / u_res.y;
  float p = radians(u_angle);
  vec3 fwd = vec3(0.0, -sin(p), cos(p));
  vec3 up = vec3(0.0, cos(p), sin(p));
  return normalize(fwd * FOCAL + vec3(s.x, 0.0, 0.0) + up * s.y);
}

// how wide the texture reaches, as x / depth: the frame's half width at its bottom edge, with margin
float spread() {
  float p = radians(u_angle);
  return 2.8 * (0.5 * u_res.x / u_res.y) / max(FOCAL * cos(p) - 0.5 * sin(p), 0.2);
}

// ground position (x, depth) <-> texture uv, in inverse depth
vec2 toUv(vec2 xz) {
  float z = max(xz.y, ZMIN);
  return vec2(0.5 + xz.x / (z * spread()), (1.0 / ZMIN - 1.0 / z) / (1.0 / ZMIN - 1.0 / ZFAR));
}
vec2 fromUv(vec2 uv) {
  float z = 1.0 / (1.0 / ZMIN - uv.y * (1.0 / ZMIN - 1.0 / ZFAR));
  return vec2((uv.x - 0.5) * z * spread(), z);
}

// where the pointer's ray meets the ground, halfway up the relief
vec2 pointerGround() {
  vec3 d = rayDir(u_pointer);
  float t = (CAM_Y - 0.45 * u_height) / max(-d.y, 0.02);
  return (vec3(0.0, CAM_Y, 0.0) + d * t).xz;
}
`,N=`
uniform float u_scale;
uniform float u_hill;
${M}
${A}
float source(vec2 frag) {
  vec2 xz = fromUv(frag / u_res);
  float t = u_time * 0.03;
  vec2 p = (xz + vec2(0.0, u_time * 0.08)) / (1.5 * u_scale);
  float h = (terrain(p, t) - 0.5) * 1.35 + 0.5;
  vec2 dp = xz - pointerGround();
  h += exp(-dot(dp, dp) / 0.5) * u_pointerAmt * u_hill * 0.3;
  // eased into 0.03..0.97 rather than clipped: a clipped peak is a flat plateau, which reads as one
  // solid contour
  float top = 0.8 + 0.17 * (1.0 - exp(-max(h - 0.8, 0.0) / 0.17));
  float bottom = 0.2 - 0.17 * (1.0 - exp(-max(0.2 - h, 0.0) / 0.17));
  return h > 0.8 ? top : h < 0.2 ? bottom : h;
}
`,P=l(N,.75),F=e=>e.getExtension(`EXT_color_buffer_float`)?P(e):null,I=`
uniform sampler2D u_tex;
uniform float u_density;
uniform float u_thickness;
uniform float u_major;
uniform float u_fill;
uniform float u_relief;
uniform float u_fade;   // haze toward the horizon
${M}

float heightAt(vec2 xz) {
  return textureLod(u_tex, toUv(xz), 0.0).r * 4.0; // stored at a quarter
}

vec3 shade(vec2 frag) {
  vec3 ro = vec3(0.0, CAM_Y, 0.0);
  vec3 rd = rayDir(frag);
  float H = 0.9 * u_height;

  // the haze and the sky: page colour, with a faint glow of the palette along the horizon
  vec3 glowCol = paletteRampLch(mix(0.55, 0.5, u_dark));
  float horizon = exp(-abs(rd.y) * 9.0);
  vec3 sky = mix(u_bg, glowCol, horizon * mix(0.06, 0.14, u_dark) * u_fade);

  if (rd.y > -0.002) return oklabToLinear(sky);
  float t0 = (CAM_Y - H) / -rd.y;
  float t1 = min(CAM_Y / -rd.y, ZFAR * 0.97 / max(rd.z, 0.01));
  if (t0 >= t1) return oklabToLinear(sky);

  // march out in growing steps (even in inverse depth), then close in on the crossing
  float lo = t0;
  float hi = -1.0;
  for (int i = 1; i <= 56; i++) {
    float t = t0 * pow(t1 / t0, float(i) / 56.0);
    vec3 pos = ro + rd * t;
    if (pos.y <= heightAt(pos.xz) * H) {
      hi = t;
      break;
    }
    lo = t;
  }
  if (hi < 0.0) return oklabToLinear(sky);
  for (int i = 0; i < 6; i++) {
    float mid = 0.5 * (lo + hi);
    vec3 pos = ro + rd * mid;
    if (pos.y <= heightAt(pos.xz) * H) hi = mid;
    else lo = mid;
  }
  vec3 pos = ro + rd * hi;
  float z = pos.z;
  float h = heightAt(pos.xz);

  // slope, for the lighting
  float e = 0.012 * z;
  vec2 g = vec2(heightAt(pos.xz + vec2(e, 0.0)) - heightAt(pos.xz - vec2(e, 0.0)), heightAt(pos.xz + vec2(0.0, e)) - heightAt(pos.xz - vec2(0.0, e))) * H / (2.0 * e);
  vec3 n = normalize(vec3(-g.x, 1.0, -g.y));
  float lambert = dot(n, normalize(vec3(-0.6, 0.55, 0.55)));
  float facing = clamp(lambert, 0.0, 1.0);

  vec2 dp = pos.xz - pointerGround();
  float near = exp(-dot(dp, dp) / 0.9) * u_pointerAmt;

  float v = h * u_density;
  float fw = max(fwidth(v), 1e-5);
  float idx = floor(v + 0.5);
  float major = u_major > 0.5 && mod(idx, u_major) < 0.5 ? 1.0 : 0.0;
  float d = abs(fract(v + 0.5) - 0.5) / fw;
  // nearer lines draw a little heavier, as they would in perspective
  float w = u_thickness * u_dpr * (1.0 + major * 0.7) * clamp(2.6 / z, 0.7, 1.7) * 0.5;
  float line = 1.0 - smoothstep(w - 0.65, w + 0.65, d);
  float crowd = smoothstep(0.1, 0.32, w * fw);
  line = mix(line, min(2.0 * w * fw, 1.0) * 0.6, crowd);
  // a jump far bigger than any slope is a ridge's silhouette, not crowded lines: draw nothing there
  line *= 1.0 - smoothstep(0.45, 0.9, w * fw);
  float halo = exp(-d / (6.0 * u_dpr)) * major * (1.0 - crowd) * 0.4 * u_dark;

  // ground: page colour tinted by height, lit by its slope; the far side of each ridge falls dark
  vec3 ground = mix(u_bg, paletteRampLch(mix(0.62, 0.4, u_dark) + (h - 0.5) * 0.4), clamp(u_fill * (0.05 + 0.16 * h), 0.0, 1.0));
  ground.x += u_relief * (facing - 0.45) * mix(0.09, 0.07, u_dark);

  float tone = mix(0.12 + 0.4 * h, 0.42 + 0.52 * h, u_dark) + major * mix(-0.08, 0.1, u_dark) + near * mix(-0.05, 0.12, u_dark);
  vec3 ink = paletteRampLch(clamp(tone, 0.0, 1.0));
  // lines on slopes turned from the light dim a little, so the relief reads through them too
  float lit = mix(1.0, 0.55 + 0.45 * facing, u_relief * 0.6);
  float alpha = line * (0.34 + 0.25 * h + major * 0.36 + near * 0.35) * lit;
  vec3 col = mix(ground, ink, clamp(alpha, 0.0, 1.0));
  col = mix(col, ink, clamp(halo * lit, 0.0, 1.0));

  float haze = smoothstep(ZFAR * 0.12, ZFAR * 0.85, z) * u_fade;
  return oklabToLinear(mix(col, sky, clamp(haze, 0.0, 1.0)));
}
`,L=`#178a6a`,R=[[.24,.55,.06],[.4,.85,.03],[.56,1,0],[.72,.75,-.03],[.88,.4,-.06]];function z({color:e=L,colors:t,perspective:n=!0,angle:r=28,height:i=1,density:a=18,thickness:o=1,scale:s=1,major:c=5,fill:l=.6,relief:d=1,fade:f=.7,speed:m=1,animate:h=!0,interactive:g=!0,hill:_=1,grain:v=.02,background:y,...b}){let x=k(e||L,t,R);return(0,p.jsx)(u,{shader:n?I:j,plainShader:n?j:void 0,prepass:n?F:void 0,uniforms:{u_angle:r,u_height:i,u_density:a,u_thickness:o,u_scale:s,u_major:c,u_fill:l,u_relief:d,u_fade:f,u_hill:_},colors:x,speed:m,animate:h,interactive:g,follow:.7,grain:v,background:y,maxDpr:n?1.5:1.75,fallback:(e,t)=>`radial-gradient(ellipse at 30% 40%, ${x[e?x.length-1:0]}14, transparent 60%), ${t}`,...b})}function B(e){return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)}function V(){return window.innerWidth*window.innerHeight}function H({active:e,reading:t}){let n=(0,d.useSyncExternalStore)(B,V),r=Math.min(1,Math.sqrt((t?518400:81e4)/n));return(0,p.jsx)(z,{className:`sr-field`,background:`#0c0d10`,color:`#6a88b1`,density:14,thickness:.82,relief:.7,maxDpr:r,maxFps:30,speed:t?.65:1,animate:e,interactive:e&&!t})}var U;function W(){return o(()=>import(`./distill-entry-BqwOtAwe.js`),__vite__mapDeps([7,4,5,8]))}function G(){navigator.connection?.saveData||U||(U=new Image,U.decoding=`async`,U.fetchPriority=`low`,U.src=s(`/media/smartreport/scene-weather`),W().catch(()=>{}))}function K({active:e=!0,onClose:t}){let n=(0,d.useRef)(null),r=(0,d.useRef)(null),i=T(),a=e&&!i.showing;(0,d.useLayoutEffect)(()=>{let e=document.querySelector(`meta[name="theme-color"]`),t=e?.content;return e&&(e.content=`#0c0d10`),()=>{e&&(e.content=t),r.current?.destroy(),r.current=null}},[]),(0,d.useLayoutEffect)(()=>{if(!e)return;let t=!1,i=n.current,o=requestAnimationFrame(async()=>{let{mountOverviewBelt:e}=await W();if(t||(r.current??=e(i),!a))return;let n=i.querySelector(`.distill`).getAnimations();await Promise.allSettled(n.map(e=>e.finished)),t||r.current.setActive(!0)});return()=>{t=!0,cancelAnimationFrame(o),r.current?.setActive(!1)}},[e,a]);function o(e){e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||(e.preventDefault(),t(`top`))}return(0,p.jsxs)(`div`,{ref:n,className:`project-case__body smartreport-overview`,"data-case-open":i.showing?``:void 0,children:[(0,p.jsx)(H,{active:e,reading:i.showing}),(0,p.jsxs)(`header`,{className:`project-header vante-top`,children:[(0,p.jsx)(`a`,{className:`portfolio-brand`,href:`/?view=top`,onClick:o,"aria-label":`陈江滔作品集首页`,children:(0,p.jsx)(`span`,{className:`portfolio-wordmark`,"aria-hidden":`true`})}),!i.showing&&(0,p.jsx)(`nav`,{"aria-label":`项目导航`,children:(0,p.jsxs)(`button`,{type:`button`,className:`portfolio-close`,onClick:()=>t(`grid`),"aria-label":history.state?.fromAbout?`Close，返回关于我`:`Close，返回作品集`,children:[`Close`,(0,p.jsx)(`span`,{className:`portfolio-close__icon`,"aria-hidden":`true`})]})})]}),(0,p.jsxs)(`main`,{className:`distill`,lang:`en`,children:[(0,p.jsxs)(`div`,{className:`hero-copy`,lang:`zh-CN`,children:[(0,p.jsxs)(`div`,{className:`hero-heading`,children:[(0,p.jsx)(`p`,{className:`eyebrow`,lang:`en`,children:`VISUAL REPORTING FOR ENGINEERING`}),(0,p.jsx)(`h1`,{id:`smartreport-overview-title`,lang:`en`,tabIndex:-1,children:`Smart Report`})]}),(0,p.jsxs)(`div`,{className:`hero-detail`,children:[(0,p.jsx)(`p`,{children:`智述是工程团队用来讲解施工方案的三维汇报工具。我负责交互与视觉设计，让工程师能为每一页选好模型视角。预览时，翻到哪一页，镜头就切到对应的位置。`}),(0,p.jsx)(`a`,{className:`case-link`,href:i.href,onClick:i.open,onPointerEnter:i.preload,onFocus:i.preload,children:`项目详情`})]})]}),(0,p.jsxs)(`div`,{className:`distill-belt`,tabIndex:0,role:`region`,lang:`zh-CN`,"aria-label":`Smart Report 功能录屏，可左右拖动或用左右方向键切换`,children:[(0,p.jsx)(`div`,{className:`belt-codes`,"aria-hidden":`true`}),(0,p.jsx)(`div`,{className:`belt-cards`}),(0,p.jsx)(`canvas`,{"aria-hidden":`true`})]}),(0,p.jsxs)(`div`,{className:`scanner`,"aria-hidden":`true`,children:[(0,p.jsx)(`b`,{}),(0,p.jsx)(`i`,{})]}),(0,p.jsxs)(`div`,{className:`badge`,lang:`zh-CN`,"aria-hidden":`true`,children:[(0,p.jsx)(`span`,{children:`功能录屏`}),(0,p.jsxs)(`div`,{className:`counter`,children:[(0,p.jsx)(`span`,{"data-number":``,children:`01 / 06`}),(0,p.jsx)(`span`,{"data-category":``,children:`场景功能`})]})]})]}),i.layer]})}export{K as default,G as prepareSmartReportOverview};