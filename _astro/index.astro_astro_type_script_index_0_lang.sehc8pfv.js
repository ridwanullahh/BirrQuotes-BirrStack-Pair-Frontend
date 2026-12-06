import{l as i}from"./lb.HhLx9kjf.js";import{m as o}from"./api.CayBgSP2.js";const s=document.getElementById("bq-saved"),c=await i.restore();c?(async()=>{if(s)try{const a=(await o.listBookmarks()).filter(t=>t.quote);if(a.length===0){s.innerHTML=`
            <div class="empty-state">
              <p class="empty-title">Your shelf is empty</p>
              <p class="muted">Tap <strong>Save</strong> on any quote and it will wait for you here.</p>
              <a class="btn btn-primary btn-sm" href="/">Browse quotes</a>
            </div>`;return}s.innerHTML="";for(const{quote:t,bookmark:n}of a){const e=document.createElement("article");e.className="saved-item plate plate-hover",e.innerHTML=`
            <div class="si-main">
              ${t?.textArabic?`<p class="arabic si-ar">${t.textArabic}</p>`:""}
              ${t?.textTranslation?`<p class="si-tr">${t.textTranslation}</p>`:""}
              <p class="mono faint si-src">${t?.sourceCitation??""}</p>
            </div>
            <div class="si-actions">
              <a class="btn btn-ghost btn-sm" href="/q/${t?.slug}">Open</a>
              <button type="button" class="btn btn-quiet btn-sm si-remove" data-id="${n.id}">Remove</button>
            </div>`,e.querySelector(".si-remove")?.addEventListener("click",async r=>{const m=r.currentTarget;try{await o.toggleBookmark(t?.id??""),e.remove(),window.__bqToast("Removed from your shelf.")}catch{window.__bqToast("Could not remove — try again.")}}),s.appendChild(e)}}catch{s.innerHTML='<p class="hint faint">Could not load your shelf — refresh to try again.</p>'}})():window.location.href="/auth/sign-in?next=/saved";
