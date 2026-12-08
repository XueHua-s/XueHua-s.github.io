const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["_astro/mermaid.core.PC3J_boi.js","_astro/preload-helper.BlTxHScW.js","_astro/_commonjsHelpers.CqkleIqs.js","_astro/_Uint8Array.CF0sjrPO.js"])))=>i.map(i=>d[i]);
import{_ as v}from"./preload-helper.BlTxHScW.js";import{c as g}from"./clipboard.o_vaJMhi.js";function w(){return`
    <div class="mermaid-toolbar">
      <div class="mermaid-dots">
        <span class="mermaid-dot red"></span>
        <span class="mermaid-dot yellow"></span>
        <span class="mermaid-dot green"></span>
        <span class="mermaid-language">mermaid</span>
      </div>
      <div class="mermaid-actions">
        <button type="button" class="mermaid-button mermaid-fullscreen" aria-label="Fullscreen" title="Fullscreen" disabled>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"></path>
          </svg>
        </button>
        <button type="button" class="mermaid-button mermaid-copy" aria-label="Copy source" title="Copy source">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 448 512" fill="currentColor">
            <path d="M192 0c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-200.6c0-17.4-7.1-34.1-19.7-46.2L370.6 17.8C358.7 6.4 342.8 0 326.3 0L192 0zM64 128c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-16-64 0 0 16-192 0 0-256 16 0 0-64-16 0z"/>
          </svg>
        </button>
      </div>
    </div>
  `}function y(){const r=`checkmark-mermaid-${Date.now()}`;return`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24">
      <mask id="${r}">
        <g fill="none" stroke="#fff" stroke-dasharray="24" stroke-dashoffset="24" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">
          <path d="M2 13.5l4 4l10.75 -10.75"><animate fill="freeze" attributeName="stroke-dashoffset" dur="0.4s" values="24;0"/></path>
          <path stroke="#000" stroke-width="6" d="M7.5 13.5l4 4l10.75 -10.75"><animate fill="freeze" attributeName="stroke-dashoffset" begin="0.4s" dur="0.4s" values="24;0"/></path>
          <path d="M7.5 13.5l4 4l10.75 -10.75"><animate fill="freeze" attributeName="stroke-dashoffset" begin="0.4s" dur="0.4s" values="24;0"/></path>
        </g>
      </mask>
      <rect width="24" height="24" fill="currentColor" mask="url(#${r})"/>
    </svg>`}function p(r,s){const t=r.parentElement;if(!t?.classList.contains("mermaid-wrapper"))return;const a=t.querySelector(".mermaid-fullscreen");a&&(a.disabled=!s)}function k(r,s){if(r.parentElement?.classList.contains("mermaid-wrapper"))return;const t=document.createElement("div");t.className="mermaid-wrapper",r.parentNode?.insertBefore(t,r),t.appendChild(r),r.insertAdjacentHTML("beforebegin",w());const a=t.querySelector(".mermaid-copy");if(a){const o=a.innerHTML,e=async()=>{await g(s)&&(a.classList.add("copied"),a.innerHTML=y(),setTimeout(()=>{a.classList.remove("copied"),a.innerHTML=o},2e3))};a.addEventListener("click",()=>{e()})}const i=t.querySelector(".mermaid-fullscreen");i&&i.addEventListener("click",()=>{const o=r.querySelector("svg")?.outerHTML;o&&window.dispatchEvent(new CustomEvent("open-mermaid-fullscreen",{detail:{svg:o,source:s}}))})}let C=0;function f(r,s){const t=document.createElement("code");t.className="language-mermaid",t.textContent=s,r.replaceChildren(t),r.dataset.mermaidState="fallback",r.removeAttribute("data-processed"),p(r,!1)}async function M(r,s,t){if(t.aborted)return;const a=Array.from(r,e=>{const n=e.dataset.diagram??e.textContent??"";return e.dataset.diagram=n,e.closest('[data-mermaid-toolbar="off"]')||k(e,n),e.dataset.mermaidState!=="ready"&&(e.dataset.mermaidState="loading"),{pre:e,source:n}});let i;try{if({default:i}=await v(()=>import("./mermaid.core.PC3J_boi.js").then(e=>e.be),__vite__mapDeps([0,1,2,3])),t.aborted)return;i.initialize({startOnLoad:!1,suppressErrorRendering:!0,theme:s,gitGraph:{mainBranchName:"main",showCommitLabel:!0,showBranches:!0,rotateCommitLabel:!0}})}catch(e){if(t.aborted)return;console.error("[Mermaid] Could not initialize renderer:",e);for(const{pre:n,source:d}of a)f(n,d);return}const o=document.createElement("div");o.setAttribute("aria-hidden","true"),o.style.cssText="position:absolute;left:-10000px;top:0;visibility:hidden",document.body.append(o);try{for(const{pre:e,source:n}of a){if(t.aborted)return;try{const{svg:d,bindFunctions:c}=await i.render(`mermaid-${++C}`,n,o);if(t.aborted||!e.isConnected)return;e.innerHTML=d,c?.(e),e.dataset.mermaidState="ready",e.dataset.processed="true",p(e,!0)}catch(d){if(t.aborted||!e.isConnected)return;console.error("[Mermaid] Could not render diagram:",d),f(e,n)}}}finally{o.remove()}}let h=!1;function L(){return(document.documentElement.dataset.theme??document.body.dataset.theme)==="dark"?"dark":"default"}function E(){if(h)return;h=!0;let r,s,t,a=!1,i=Promise.resolve();const o=()=>{if(a)return;const c=document.body,l=L();if(r===c&&s===l)return;r=c,s=l,t?.abort();const m=c.querySelectorAll("pre.mermaid");if(m.length===0)return;t=new AbortController;const{signal:u}=t;i=i.then(()=>M(m,l,u)).catch(b=>{u.aborted||console.error("[Mermaid] Could not render diagrams:",b)})},e=new MutationObserver(o),n={attributeFilter:["data-theme"]},d=()=>{a=!1,e.disconnect(),e.observe(document.documentElement,n),e.observe(document.body,n),o()};document.addEventListener("astro:before-swap",()=>{a=!0,t?.abort(),r=void 0,e.disconnect()}),document.addEventListener("astro:page-load",d),d()}E();
