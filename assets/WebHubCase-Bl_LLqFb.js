const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/gallery-CkG0Ay5J.js","assets/webhubExamples-BdZzLg5F.js"])))=>i.map(i=>d[i]);
import{a as e,i as t,n,t as r}from"./jsx-runtime-Wy9s6hX0.js";import{t as i}from"./horizon-gradient-30nwtCCc.js";import{t as a}from"./case-header-buttons-DRSmnvTp.js";import{n as o}from"./PortfolioBackground-BdinhMBr.js";var s=e(n(),1),c=`<section class="gallery" aria-labelledby="webhub-case-title">
  <div class="ring-reflection" aria-hidden="true"></div>
  <canvas id="stage" tabindex="0" aria-label="环形画廊。左右方向键切换作品，上下方向键调整视角，回车展开当前作品。"></canvas>
  <div class="numbers" aria-hidden="true"></div>
  <section class="project" aria-labelledby="print-title" aria-hidden="true" inert>
    <figure class="module-viewer" aria-label="模块界面" hidden>
      <button type="button" class="module-screen" aria-label="放大查看完整页面截图" aria-haspopup="dialog">
        <span class="module-image"></span>
        <span class="module-zoom" aria-hidden="true">放大
          <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"
            stroke-linecap="round" stroke-linejoin="round" focusable="false">
            <path d="M3.5 12.5 12.5 3.5M4 3.5h8.5V12" />
          </svg>
        </span>
      </button>
      <div class="module-pages" role="group" aria-label="选择页面"></div>
    </figure>
    <div class="project-copy" role="group" aria-labelledby="print-title" tabindex="0">
      <header class="project-heading"></header>
      <dl class="facts"></dl>
      <p class="note"></p>
      <div class="project-actions">
        <button class="back" type="button" aria-description="也可向上或向下滚动返回画廊">
          <span class="mask"><span class="line ink">
            <svg class="back-mouse" width="13" height="19" viewBox="0 0 13 19" fill="none" stroke="currentColor" aria-hidden="true" focusable="false">
              <rect x=".625" y=".625" width="11.75" height="17.75" rx="5.875" stroke-width="1.25" />
              <path d="M6.5 6v3" stroke-width="2" stroke-linecap="round" />
            </svg>
            <span class="back-label">Return to prints</span>
          </span></span>
        </button>
        <a class="project-method mask" hidden>
          <span class="line ink">
            <span class="method-label"></span>
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor"
              stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
              <path d="M3.5 12.5 12.5 3.5M4 3.5h8.5V12" />
            </svg>
          </span>
        </a>
      </div>
    </div>
  </section>
  <div class="thumbs" role="group" aria-label="Print variations" aria-hidden="true" inert></div>
  <header class="gallery-header vante-top">
    <!-- case-header-buttons -->
  </header>
  <div class="gallery-intro-group">
    <h1 id="webhub-case-title" class="wordmark" tabindex="-1">WebHub</h1>
    <p class="gallery-intro">
      <span>面向出海制造企业的多语言建站与运营工作台。</span>
      <span class="gallery-summary"><span>我负责交互与视觉设计，把建站拆成六步。</span><span>AI 提出建议，团队核对内容、决定何时发布。</span></span>
    </p>
  </div>
  <div class="fallback" aria-label="作品照片" tabindex="0" hidden></div>
  <a class="gallery-pill gallery-demo" target="_blank" rel="noopener noreferrer"><span>打开原型</span></a>
  <footer class="gallery-footer">
    <p class="vante-index gallery-discipline" lang="en">UX<s>/</s>AI<s>/</s>PRODUCT DESIGN</p>
    <p class="caption" aria-live="polite" aria-atomic="true">
      <span class="count"></span>
      <span class="caption-mask"><span class="caption-title">AI 建站流程</span></span>
    </p>
  </footer>
</section>
`,l=[[`01`,`AI 建站流程`],[`02`,`网站建设`],[`03`,`增长驾驶舱`],[`04`,`网站概览`],[`05`,`网站审查`],[`06`,`内容运营`],[`07`,`智能落地页`],[`08`,`网站询盘`],[`09`,`网站数据分析`],[`10`,`运维与设置`],[`11`,`企业知识库`],[`12`,`账号与权益`]].map(([e,t])=>({directory:e,title:t,width:432,height:243,gap:60})),u=2*Math.PI,d=Math.tan(Math.PI/12),f=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),p=(e,t,n)=>e+(t-e)*n,m=e=>{let t=f(e);return t*t*(3-2*t)};function h(e){let t=e.getBoundingClientRect(),n=t.width?e.clientWidth/t.width:1,r=t.height?e.clientHeight/t.height:1;return function(e){let i=e.getBoundingClientRect();return{left:(i.left-t.left)*n,right:(i.right-t.left)*n,top:(i.top-t.top)*r,bottom:(i.bottom-t.top)*r}}}function g(e,t=h(e)){let n=e.querySelector(`.gallery-header`),r=e.querySelector(`.wordmark`),i=t(r),a=t(n).bottom;return{headerBottom:a,introMinTop:i.left>=t(n.firstElementChild).right+12&&i.right<=t(n.lastElementChild).left-12?Math.max(12,a-r.offsetHeight):a+12,introHeight:e.querySelector(`.gallery-intro-group`).offsetHeight,demoHeight:e.querySelector(`.gallery-demo`).offsetHeight,footerTop:t(e.querySelector(`.gallery-footer`)).top}}function _(e,t,n){e.style.setProperty(`--intro-top`,Math.round(t)+`px`),e.style.setProperty(`--demo-top`,Math.round(n)+`px`)}function v(e,t,n,r){let i=e/t<=1.05?`tall`:t<=520||e<=860?`short`:`wide`,a=i===`tall`?Math.min(.46*t/504,e/430):Math.min(e/1180,Math.min(.56*t,Math.max(560,.315*e))/504),o=504*a,s=Math.max(a,.68),c=12.5*s,l=0,h=n.map(t=>{t.aspect&&(t.width=8*Math.round(Math.min(t.height*f(t.aspect,.68,1.5),.7*e/a)/8));let n=l+t.width*a/2;return l+=(t.width+t.gap)*a,n}),g=Math.max(u*420*a,l),_=g/u,v=t/(2*d),y=.546*o,b=Math.max(...n.map(e=>e.height*a))-y,x=Math.max(b,b*v/(v+2*_)),S=f(.043*t,16,48),C=f(.048*t,24,56)+12,w=2*_/Math.sqrt(1+2*_/v),T=.8*e/w,E=Math.min(Math.PI/2,n[0].width*a/(2*_)),D=2*v*_*Math.sin(E)/(v+_*(1-Math.cos(E))),O=Math.min(.72*e,288+.16*(e-400),400),k=m((1.1-e/t)/.22),A=p(T,Math.max(T,O/D),k),j=r.footerTop-10-r.introMinTop-r.introHeight-S-C-r.demoHeight-8,M=Math.min(A,Math.max(1,j)/(y+30*s+x)),N=t/2-(y+30*s)*M-8,P=t/2+x*M,F=r.introHeight+S+P-N+C+r.demoHeight,I=(t-F)/2-Math.min(.018*t,18),L=Math.max(r.introMinTop,Math.min(I,r.footerTop-10-F)),R=L+r.introHeight+S-N;return{tier:i,S:a,H0:o,U:s,railHeight:c,centers:h,circumference:g,R:_,D:v,ringScale:M,ringShift:R,introTop:L,demoTop:P+R+C}}var y=t({default:()=>E,prepareWebHubGallery:()=>w}),b=r(),x={__html:c.replace(`<!-- case-header-buttons -->`,a)},S=!1;function C(){return o(()=>import(`./gallery-CkG0Ay5J.js`),__vite__mapDeps([0,1]))}function w(){S||navigator.connection?.saveData||(S=!0,C().then(e=>e.preloadRingCovers()).catch(()=>{S=!1}))}function T(e){let t=window.matchMedia(`(prefers-reduced-motion: reduce)`);if(t.matches||!e.animate)return;let n=performance.now(),r=[];function i(t,n,i,a,o){for(let s of e.querySelectorAll(t))r.push(s.animate(n,{delay:i,duration:a,easing:o,fill:`backwards`}))}i(`.webhub-sky > div`,[{transform:`translateY(-28%)`},{transform:`none`}],0,2200,`cubic-bezier(.36,.05,.19,1)`),i(`.wordmark`,[{opacity:0,transform:`translateY(8px)`},{opacity:1,transform:`none`}],540,360,`ease-out`),i(`.gallery-intro`,[{clipPath:`inset(-20px -30px calc(100% + 20px))`},{clipPath:`inset(-20px -30px)`}],740,280,`ease-out`),i(`.fallback, .gallery-demo, .gallery-footer`,[{opacity:0,visibility:`hidden`},{}],890,360,`ease-out`);let a=()=>r.forEach(e=>e.cancel());return t.addEventListener(`change`,a,{once:!0}),{revealRing(){t.matches||i(`#stage, .numbers, .ring-reflection`,[{opacity:0,visibility:`hidden`},{}],Math.max(0,890-(performance.now()-n)),360,`ease-out`)},dispose(){t.removeEventListener(`change`,a),a()}}}function E({project:e,onClose:t,active:n=!0}){let r=(0,s.useRef)(null),a=(0,s.useRef)(null),[o,c]=(0,s.useState)(!1),u=(0,s.useEffectEvent)(()=>n),d=(0,s.useEffectEvent)(()=>t(`grid`)),f=(0,s.useEffectEvent)(()=>t());return(0,s.useLayoutEffect)(()=>{let t=r.current,n=t.querySelector(`.gallery`),i=location.hash.startsWith(`#view-`)?null:T(t);n.querySelector(`.gallery-demo`).href=e.projectUrl;let o=document.querySelector(`meta[name="theme-color"]`);o&&(o.content=`#111317`);let s=n.querySelector(`.gallery-close`),p=n.querySelector(`.gallery-brand`),m=n.closest(`dialog`),h,y=()=>{h?h.goBack():d()},b=e=>{e.target===m&&(e.preventDefault(),e.stopPropagation(),y())},x=()=>{t.dataset.galleryReady=``,i?.revealRing()};s.addEventListener(`click`,y),p.addEventListener(`click`,f),m.addEventListener(`cancel`,b,!0);let S=!1,w=()=>{if(S||h||!n.clientWidth||!n.clientHeight)return;let{introTop:e,demoTop:t}=v(n.clientWidth,n.clientHeight,l,g(n));_(n,e,t)},E=new ResizeObserver(w);E.observe(n),E.observe(n.querySelector(`.gallery-intro-group`)),queueMicrotask(w);let D,O=new Promise(e=>{D=requestAnimationFrame(()=>{D=requestAnimationFrame(e)})});return Promise.all([C(),O]).then(([{mountGallery:e}])=>{S||(E.disconnect(),h=e(n,{onExit:d,onReady:x,onReaderChange:c}),a.current=h,h.setActive(u()))}).catch(()=>{if(S)return;n.dataset.failed=``;let e=n.querySelector(`.fallback`);e.textContent=`画廊暂时无法加载，请稍后重试。`,e.hidden=!1,x()}),()=>{S=!0,i?.dispose(),E.disconnect(),cancelAnimationFrame(D),a.current=null,h?.dispose(),s.removeEventListener(`click`,y),p.removeEventListener(`click`,f),m.removeEventListener(`cancel`,b,!0),o&&(o.content=`#0a0a0b`)}},[e.projectUrl]),(0,s.useLayoutEffect)(()=>{a.current?.setActive(n)},[n]),(0,b.jsxs)(`div`,{className:`project-case__body webhub-case`,"data-reading":o||void 0,ref:r,children:[(0,b.jsx)(`div`,{className:`webhub-sky`,"aria-hidden":`true`,children:(0,b.jsx)(i,{className:`size-full`,prewarm:!0,revealWhen:()=>r.current?.hasAttribute(`data-gallery-ready`),color:`#2b35d6`,direction:`top`,curve:1,reach:1,softness:1.1,speed:n&&!o?1:0,maxFps:15,grain:.1})}),(0,b.jsx)(`div`,{dangerouslySetInnerHTML:x})]})}export{_ as a,m as c,l as d,E as default,h as i,d as l,f as n,g as o,w as prepareWebHubGallery,p as r,v as s,y as t,u};