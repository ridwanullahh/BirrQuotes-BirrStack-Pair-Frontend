import{L as d}from"./lb.HhLx9kjf.js";import{l as p}from"./live-search.CVy93p8l.js";import{e as a}from"./ui.D8QI_W5p.js";const u=document.getElementById("bq-search-form"),e=document.getElementById("bq-search-term"),s=document.getElementById("bq-search-results");function h(t){return`
      <a class="hit plate plate-hover bq-hit" href="${a(t.href)}">
        <span class="kind mono bq-hit-kind">${a(t.kind)}</span>
        ${t.arabic?`<p class="arabic bq-hit-ar">${a(t.arabic)}</p>`:""}
        <p class="bq-hit-title">${a(t.title)}</p>
        ${t.sub?`<p class="bq-hit-sub faint mono">${a(t.sub)}</p>`:""}
      </a>`}let r=!1;async function i(t){if(!s||r)return;const l=t.trim();if(l.length<2){s.innerHTML='<p class="hint faint bq-search-hint">Type at least two letters.</p>';return}r=!0,s.innerHTML='<div class="bq-results-loading"><div class="spinner"></div></div>';try{const n=await p(l,24);if(n.length===0){s.innerHTML=`<p class="hint faint bq-search-hint">Nothing found for “${a(l)}” — try another word or check the spelling.</p>`;return}s.innerHTML=`
        <p class="count mono faint bq-hits-count">${n.length} ${n.length===1?"result":"results"}</p>
        ${n.map(h).join("")}`}catch(n){const c=n instanceof d?n.message:"network error";s.innerHTML=`
        <div class="plate bq-state-error" role="alert">
          <p class="bq-state-title">Search is unavailable right now</p>
          <p class="muted">The data plane may be warming up — try again shortly.</p>
          <p class="mono faint bq-state-detail">${a(c)}</p>
          <button type="button" class="btn btn-ghost btn-sm" id="bq-search-retry">Try again</button>
        </div>`,document.getElementById("bq-search-retry")?.addEventListener("click",()=>{r=!1,i(t)})}finally{r=!1}}u?.addEventListener("submit",t=>{t.preventDefault(),e&&i(e.value)});e?.addEventListener("input",()=>{const t=e.value;window.clearTimeout(e._t),e._t=window.setTimeout(()=>void i(t),300)});const o=new URLSearchParams(window.location.search).get("q");o&&e&&(e.value=o,i(o));
