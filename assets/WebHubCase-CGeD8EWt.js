const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/gallery-CmiQHFNL.js","assets/ring-layout-DzWX71J9.js","assets/webhubExamples-BdZzLg5F.js"])))=>i.map(i=>d[i]);
import{i as e,n as t,t as n}from"./jsx-runtime-DyZJNswf.js";import{t as r}from"./horizon-gradient-DdQTYNz4.js";import{t as i}from"./case-header-buttons-DRSmnvTp.js";import{a,i as o,o as s,u as c}from"./ring-layout-DzWX71J9.js";import{t as l}from"./preload-helper-BLdHbfdN.js";var u=e(t(),1),d=`<section class="gallery" aria-labelledby="webhub-case-title">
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
  <a class="gallery-pill gallery-demo" target="_blank" rel="noopener noreferrer"><span>项目演示</span></a>
  <footer class="gallery-footer">
    <p class="vante-index gallery-discipline" lang="en">UX<s>/</s>AI<s>/</s>PRODUCT DESIGN</p>
    <p class="caption" aria-live="polite" aria-atomic="true">
      <span class="count"></span>
      <span class="caption-mask"><span class="caption-title">AI 建站流程</span></span>
    </p>
  </footer>
</section>
`,f=n(),p={__html:d.replace(`<!-- case-header-buttons -->`,i)},m=!1;function h(){return l(()=>import(`./gallery-CmiQHFNL.js`),__vite__mapDeps([0,1,2]))}function g(){m||navigator.connection?.saveData||(m=!0,h().then(e=>e.preloadRingCovers()).catch(()=>{m=!1}))}function _(e){let t=window.matchMedia(`(prefers-reduced-motion: reduce)`);if(t.matches||!e.animate)return;let n=performance.now(),r=[];function i(t,n,i,a,o){for(let s of e.querySelectorAll(t))r.push(s.animate(n,{delay:i,duration:a,easing:o,fill:`backwards`}))}i(`.webhub-sky > div`,[{transform:`translateY(-28%)`},{transform:`none`}],0,2200,`cubic-bezier(.36,.05,.19,1)`),i(`.wordmark`,[{opacity:0,transform:`translateY(8px)`},{opacity:1,transform:`none`}],540,360,`ease-out`),i(`.gallery-intro`,[{clipPath:`inset(-20px -30px calc(100% + 20px))`},{clipPath:`inset(-20px -30px)`}],740,280,`ease-out`),i(`.fallback, .gallery-demo, .gallery-footer`,[{opacity:0,visibility:`hidden`},{}],890,360,`ease-out`);let a=()=>r.forEach(e=>e.cancel());return t.addEventListener(`change`,a,{once:!0}),{revealRing(){t.matches||i(`#stage, .numbers, .ring-reflection`,[{opacity:0,visibility:`hidden`},{}],Math.max(0,890-(performance.now()-n)),360,`ease-out`)},dispose(){t.removeEventListener(`change`,a),a()}}}function v({project:e,onClose:t,active:n=!0}){let i=(0,u.useRef)(null),l=(0,u.useRef)(null),[d,m]=(0,u.useState)(!1),g=(0,u.useEffectEvent)(()=>n),v=(0,u.useEffectEvent)(()=>t(`grid`)),y=(0,u.useEffectEvent)(()=>t());return(0,u.useLayoutEffect)(()=>{let t=i.current,n=t.querySelector(`.gallery`),r=location.hash.startsWith(`#view-`)?null:_(t);n.querySelector(`.gallery-demo`).href=e.projectUrl;let u=document.querySelector(`meta[name="theme-color"]`);u&&(u.content=`#111317`);let d=n.querySelector(`.gallery-close`),f=n.querySelector(`.gallery-brand`),p=n.closest(`dialog`),b,x=()=>{b?b.goBack():v()},S=e=>{e.target===p&&(e.preventDefault(),e.stopPropagation(),x())},C=()=>{t.dataset.galleryReady=``,r?.revealRing()};d.addEventListener(`click`,x),f.addEventListener(`click`,y),p.addEventListener(`cancel`,S,!0);let w=!1,T=()=>{if(w||b||!n.clientWidth||!n.clientHeight)return;let{introTop:e,demoTop:t}=s(n.clientWidth,n.clientHeight,c,a(n));o(n,e,t)},E=new ResizeObserver(T);E.observe(n),E.observe(n.querySelector(`.gallery-intro-group`)),queueMicrotask(T);let D,O=new Promise(e=>{D=requestAnimationFrame(()=>{D=requestAnimationFrame(e)})});return Promise.all([h(),O]).then(([{mountGallery:e}])=>{w||(E.disconnect(),b=e(n,{onExit:v,onReady:C,onReaderChange:m}),l.current=b,b.setActive(g()))}).catch(()=>{if(w)return;n.dataset.failed=``;let e=n.querySelector(`.fallback`);e.textContent=`画廊暂时无法加载，请稍后重试。`,e.hidden=!1,C()}),()=>{w=!0,r?.dispose(),E.disconnect(),cancelAnimationFrame(D),l.current=null,b?.dispose(),d.removeEventListener(`click`,x),f.removeEventListener(`click`,y),p.removeEventListener(`cancel`,S,!0),u&&(u.content=`#0a0a0b`)}},[e.projectUrl]),(0,u.useLayoutEffect)(()=>{l.current?.setActive(n)},[n]),(0,f.jsxs)(`div`,{className:`project-case__body webhub-case`,"data-reading":d||void 0,ref:i,children:[(0,f.jsx)(`div`,{className:`webhub-sky`,"aria-hidden":`true`,children:(0,f.jsx)(r,{className:`size-full`,prewarm:!0,revealWhen:()=>i.current?.hasAttribute(`data-gallery-ready`),color:`#2b35d6`,direction:`top`,curve:1,reach:1,softness:1.1,speed:n&&!d?1:0,maxFps:15,grain:.1})}),(0,f.jsx)(`div`,{dangerouslySetInnerHTML:p})]})}export{v as default,g as prepareWebHubGallery};