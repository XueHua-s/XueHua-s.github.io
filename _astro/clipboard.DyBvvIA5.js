let d=0;async function l(e){try{return await navigator.clipboard.writeText(e),!0}catch(r){try{const t=document.createElement("textarea");t.value=e,t.style.position="fixed",t.style.left="-999999px",t.style.top="-999999px",document.body.appendChild(t),t.focus(),t.select();const a=document.execCommand("copy");return document.body.removeChild(t),a}catch{return console.error("Failed to copy:",r),!1}}}function u(e){const r=`${e}-${++d}`;return`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24">
      <mask id="${r}">
        <g fill="none" stroke="#fff" stroke-dasharray="24" stroke-dashoffset="24" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">
          <path d="M2 13.5l4 4l10.75 -10.75">
            <animate fill="freeze" attributeName="stroke-dashoffset" dur="0.4s" values="24;0"/>
          </path>
          <path stroke="#000" stroke-width="6" d="M7.5 13.5l4 4l10.75 -10.75">
            <animate fill="freeze" attributeName="stroke-dashoffset" begin="0.4s" dur="0.4s" values="24;0"/>
          </path>
          <path d="M7.5 13.5l4 4l10.75 -10.75">
            <animate fill="freeze" attributeName="stroke-dashoffset" begin="0.4s" dur="0.4s" values="24;0"/>
          </path>
        </g>
      </mask>
      <rect width="24" height="24" fill="currentColor" mask="url(#${r})"/>
    </svg>`}function h(e,r,{checkmarkPrefix:t,onCopied:a,signal:s}){if(s?.aborted)return;const c=e.innerHTML;let o;const i=()=>{o=void 0,e.classList.remove("copied"),e.innerHTML=c},n=async()=>{!await l(r)||s?.aborted||(e.classList.add("copied"),e.innerHTML=u(t),a?.(r),clearTimeout(o),o=setTimeout(i,2e3))};e.addEventListener("click",()=>void n(),{signal:s}),s?.addEventListener("abort",()=>{o!==void 0&&(clearTimeout(o),i())},{once:!0})}export{h as b,l as c};
