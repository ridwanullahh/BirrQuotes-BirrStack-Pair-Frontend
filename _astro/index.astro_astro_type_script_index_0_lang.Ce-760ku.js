import{l as n,b as i}from"./lb.HhLx9kjf.js";const t=document.getElementById("bq-proposals"),r=await n.restore();r?(async()=>{if(t)try{const a=(await i.list("quote_proposals",{filter:{field:"proposerAuthUserId",op:"eq",value:r.id},sort:"_created_at:desc",limit:100},!0)).data;if(a.length===0){t.innerHTML=`
            <div class="empty-state">
              <p class="empty-title">No proposals yet</p>
              <p class="muted">Found a verified quote missing from the library? Propose it — with its source — and the moderators will review it.</p>
              <a class="btn btn-primary btn-sm" href="/me/proposals/new">Propose your first quote</a>
            </div>`;return}t.innerHTML="";const o={pending:"badge-gold",approved:"badge-green",rejected:"badge-danger",withdrawn:""};for(const e of a){const s=document.createElement("article");s.className="prop plate",s.innerHTML=`
            <header class="prop-head">
              <span class="badge ${o[e.status]??""}">${e.status}</span>
              <span class="mono faint">${new Date(e.createdAt).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})}</span>
            </header>
            ${e.textArabic?`<p class="arabic prop-ar">${e.textArabic}</p>`:""}
            ${e.textTranslation?`<p class="prop-tr">${e.textTranslation}</p>`:""}
            <p class="mono faint prop-src">${e.sourceCitation}${e.scholarName?` — ${e.scholarName}`:""}</p>
            ${e.reviewerNote?`<p class="prop-note"><strong>Reviewer:</strong> ${e.reviewerNote}</p>`:""}`,t.appendChild(s)}}catch{t.innerHTML='<p class="hint faint">Could not load your proposals — refresh to try again.</p>'}})():window.location.href="/auth/sign-in?next=/me/proposals";
