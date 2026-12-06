import{b as l,a as f}from"./api.CayBgSP2.js";import{a as p,L as m,b as c}from"./lb.HhLx9kjf.js";let d=[];function u(o){const s=document.createElement("div");return s.textContent=o,s.innerHTML}function b(o){window.__bqToast(o)}function r(){const o=document.getElementById("bq-filter")?.value?.toLowerCase()??"",s=document.getElementById("bq-state")?.value??"all",n=document.getElementById("bq-rows");if(!n)return;const i=d.filter(t=>s==="published"&&!t.quote.isPublished||s==="draft"&&t.quote.isPublished?!1:o?`${t.quote.textArabic} ${t.quote.textTranslation} ${t.quote.sourceCitation} ${t.scholar} ${t.category}`.toLowerCase().includes(o):!0);if(i.length===0){n.innerHTML='<tr><td colspan="6" class="empty-row">No quotes match.</td></tr>';return}n.innerHTML="";for(const t of i){const e=document.createElement("tr");e.innerHTML=`
        <td>
          <span class="row-ar">${u(t.quote.textArabic.slice(0,90))}</span>
          <span class="row-title faint mono">${u((t.quote.textTranslation??t.quote.sourceCitation).slice(0,70))}</span>
        </td>
        <td>${u(t.scholar)}</td>
        <td>${u(t.category)}</td>
        <td>
          <span class="badge ${t.quote.isPublished?"badge-green":""}">${t.quote.isPublished?"published":"draft"}</span>
          ${t.quote.featured?'<span class="badge badge-gold" style="margin-top:4px">featured</span>':""}
        </td>
        <td class="mono faint">${t.quote.viewCount??0}v · ${t.quote.reactionCount??0}r</td>
        <td>
          <div class="row-actions">
            <button type="button" class="mini" data-act="publish" data-id="${t.quote.id}">${t.quote.isPublished?"Unpublish":"Publish"}</button>
            <button type="button" class="mini" data-act="feature" data-id="${t.quote.id}">${t.quote.featured?"Unfeature":"Feature"}</button>
            <a class="mini" href="/admin/quotes/edit?id=${t.quote.id}">Edit</a>
            <a class="mini" href="/q/${t.quote.slug}" target="_blank" rel="noopener noreferrer">View</a>
            <button type="button" class="mini mini-danger" data-act="delete" data-id="${t.quote.id}">Delete</button>
          </div>
        </td>`,n.appendChild(e)}}document.getElementById("bq-filter")?.addEventListener("input",r);document.getElementById("bq-state")?.addEventListener("change",r);document.getElementById("bq-rows")?.addEventListener("click",async o=>{const s=o.target.closest("button[data-act]");if(!s)return;const n=p.currentUser;if(!n)return;const i=s.dataset.id??"",t=s.dataset.act,e=d.find(a=>a.quote.id===i);try{if(t==="publish"&&e)await l.update("quotes",n,i,{isPublished:!e.quote.isPublished},e.quote,e.quote.textArabic.slice(0,40)),e.quote.isPublished=!e.quote.isPublished,r(),b(e.quote.isPublished?"Published — refresh the site to make it live.":"Unpublished.");else if(t==="feature"&&e)await l.update("quotes",n,i,{featured:!e.quote.featured},e.quote,e.quote.textArabic.slice(0,40)),e.quote.featured=!e.quote.featured,r();else if(t==="delete"&&e){if(!window.confirm("Delete this quote permanently? Consider unpublishing instead."))return;await l.remove("quotes",n,i,e.quote),d=d.filter(a=>a.quote.id!==i),r(),b("Quote deleted.")}}catch(a){b(a instanceof m?a.message:"Action failed.")}});(async()=>{if(await f())try{const[o,s,n]=await Promise.all([c.scanAll("quotes",()=>!0,!0),c.scanAll("scholars",()=>!0,!0),c.scanAll("categories",()=>!0,!0)]),i=new Map(s.map(a=>[a.id,a.shortName])),t=new Map(n.map(a=>[a.id,a.name]));d=o.slice().sort((a,q)=>q._created_at.localeCompare(a._created_at)).map(a=>({quote:a,scholar:i.get(a.scholarId)??"—",category:t.get(a.categoryId)??"—"})),r()}catch(o){const s=document.getElementById("bq-rows");s&&(s.innerHTML=`<tr><td colspan="6" class="empty-row">${o instanceof m?o.message:"Could not load quotes."}</td></tr>`)}})();
